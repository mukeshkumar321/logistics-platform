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

export const loadPortalConfig = async (
  portal: string,
  fallback: PortalConfig,
): Promise<PortalConfig> => {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL;
  const locale = process.env.NEXT_PUBLIC_LOCALE ?? 'en';
  const bundled: PortalConfig = { ...fallback, locale };
  if (process.env.CONFIG_SOURCE !== 'api' || !base) return bundled;

  try {
    const res = await fetch(
      `${base}/config/${portal}?locale=${encodeURIComponent(locale)}`,
      { cache: 'no-store' },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const config = (await res.json()) as Partial<PortalConfig>;
    if (!config.routes || !config.layouts)
      throw new Error('response has no routes or layouts');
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
  } catch (error) {
    logger.warn(
      `Config API unavailable for "${portal}", using bundled config`,
      String(error),
    );
    return bundled;
  }
};

const normalize = (path: string) =>
  path.split(/[?#]/)[0].replace(/\/$/, '') || '/';

export const matchRoute = (routes: SegmentsType, path: string) => {
  const target = normalize(path);
  const id = (routes['root']?.children ?? []).find(
    (childId) => routes[childId] && normalize(routes[childId].path) === target,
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
