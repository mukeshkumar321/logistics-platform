import { logger } from '@product/logger';
import type { SegmentsType } from './router';
import { deepMerge, type ConfigOverrides } from './overrides';

export type LayoutElement = {
  id: string;
  type: string;
  position?: number;
  configuration?: string;
  datasource?: string;
};
export type LayoutConfig = {
  elements?: LayoutElement[];
  gap?: string;
  direction?: 'row' | 'column';
  grow?: boolean;
  fullHeight?: boolean;
  stackBelow?: 'md';
};
export type Layouts = Record<string, LayoutConfig>;

export type PortalConfig = {
  routes: SegmentsType;
  layouts: Layouts;
} & ConfigOverrides;

const mergeConfigurations = (
  bundled: Record<string, unknown> = {},
  overrides: Record<string, unknown> = {},
): Record<string, unknown> =>
  Object.fromEntries(
    [...new Set([...Object.keys(bundled), ...Object.keys(overrides)])].map(
      (id) => [id, deepMerge(bundled[id] ?? {}, overrides[id])],
    ),
  );

type ApiConfig = Partial<PortalConfig>;
const configCache = new Map<string, { at: number; config: ApiConfig }>();
const inflight = new Map<string, Promise<ApiConfig>>();
/** After a failed refresh, retry the API at most this often (seconds-scale, not per request). */
const RETRY_AFTER_FAILURE_MS = 10_000;
export const clearConfigCache = () => {
  configCache.clear();
  inflight.clear();
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Reject a malformed API body so the portal falls back instead of crashing while rendering. */
function assertShape(config: unknown): asserts config is ApiConfig {
  if (!isRecord(config)) throw new Error('response is not an object');
  const { routes, layouts, translations, configurations } = config;
  if (!isRecord(routes) || !isRecord(layouts))
    throw new Error('response has no routes or layouts');
  for (const [id, r] of Object.entries(routes))
    if (!isRecord(r) || typeof r.path !== 'string')
      throw new Error(`route "${id}" has no path`);
  for (const [key, l] of Object.entries(layouts))
    if (
      !isRecord(l) ||
      (l.elements !== undefined && !Array.isArray(l.elements))
    )
      throw new Error(`layout "${key}" is malformed`);
  for (const [name, value] of [
    ['translations', translations],
    ['configurations', configurations],
  ] as const)
    if (value !== undefined && !isRecord(value))
      throw new Error(`${name} is malformed`);
}

const fetchApiConfig = async (url: string): Promise<ApiConfig> => {
  const timeoutMs = Number(process.env.CONFIG_TIMEOUT_MS) || 3000;
  const res = await fetch(url, {
    cache: 'no-store',
    ...(typeof AbortSignal !== 'undefined' &&
    typeof AbortSignal.timeout === 'function'
      ? { signal: AbortSignal.timeout(timeoutMs) }
      : {}),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const config = (await res.json()) as ApiConfig;
  assertShape(config);
  return config;
};

// One request per URL at a time: concurrent page renders share the same fetch.
const fetchShared = (url: string): Promise<ApiConfig> => {
  let pending = inflight.get(url);
  if (!pending) {
    pending = fetchApiConfig(url).finally(() => inflight.delete(url));
    inflight.set(url, pending);
  }
  return pending;
};

export const loadPortalConfig = async (
  portal: string,
  fallback: PortalConfig,
): Promise<PortalConfig> => {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL;
  const locale = process.env.NEXT_PUBLIC_LOCALE ?? 'en';
  const bundled: PortalConfig = { ...fallback, locale };
  if (process.env.CONFIG_SOURCE !== 'api' || !base) return bundled;

  // CACHE_TIME (seconds) keeps the API response in memory; 0/unset = always
  // fetch. Never cached in `next dev`, so config edits show on refresh.
  const ttlMs =
    process.env.NODE_ENV === 'development'
      ? 0
      : (Number(process.env.CACHE_TIME) || 0) * 1000;
  const url = `${base}/config/${portal}?locale=${encodeURIComponent(locale)}`;
  const cached = configCache.get(url);
  let config: ApiConfig | undefined =
    cached && Date.now() - cached.at < ttlMs ? cached.config : undefined;

  try {
    if (!config) {
      config = await fetchShared(url);
      if (ttlMs) configCache.set(url, { at: Date.now(), config });
    }
  } catch (error) {
    if (!cached) {
      logger.warn(
        `Config API unavailable for "${portal}", using bundled config`,
        String(error),
      );
      return bundled;
    }
    // Prefer the last good API response over the bundled config.
    logger.warn(
      `Config API unavailable for "${portal}", serving stale cached config`,
      String(error),
    );
    config = cached.config;
    // Keep serving it without re-hitting a dead API on every request.
    configCache.set(url, {
      at: Date.now() - ttlMs + Math.min(RETRY_AFTER_FAILURE_MS, ttlMs),
      config,
    });
  }
  return {
    routes: { ...fallback.routes, ...config.routes },
    layouts: { ...fallback.layouts, ...config.layouts },
    locale,
    translations: config.translations ?? fallback.translations ?? {},
    configurations: mergeConfigurations(
      fallback.configurations,
      config.configurations,
    ),
  };
};

const normalize = (path: string) =>
  path.split(/[?#]/)[0].replace(/\/$/, '') || '/';

export const matchRoute = (routes: SegmentsType, path: string) => {
  const target = normalize(path);
  const id = (routes['root']?.children ?? []).find(
    (childId) =>
      routes[childId] &&
      routes[childId].isActive !== false &&
      normalize(routes[childId].path) === target,
  );
  return id ? { id, ...routes[id] } : undefined;
};

export const stripPrefix = (url: string): string => {
  const prefix =
    process.env.PATH_BASED === 'true'
      ? (process.env.PATH_BASED_PREFIX ?? '')
      : '';
  return prefix && url.startsWith(prefix)
    ? url.slice(prefix.length) || '/'
    : url;
};
