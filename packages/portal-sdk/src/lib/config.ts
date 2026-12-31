import { logger } from '@product/logger';
import type { SegmentsType } from './router';
import type { ConfigOverrides } from './overrides';

/** `type` is a component id, `Layout` (nested layout named by `configuration`) or `Outlet` (where the matched route's page renders). */
export type LayoutElement = { id: string; type: string; position?: number; configuration?: string };
export type LayoutConfig = {
  elements?: LayoutElement[];
  gap?: string;
  /** Lay elements out in a row (default: column). */
  direction?: 'row' | 'column';
  /** Fill the remaining space of the parent layout. */
  grow?: boolean;
  /** At least the full viewport height (use on the outermost layout). */
  fullHeight?: boolean;
};
export type Layouts = Record<string, LayoutConfig>;

/** A portal's runtime configuration: where each URL goes and what each page contains. */
export type PortalConfig = { routes: SegmentsType; layouts: Layouts } & ConfigOverrides;

/**
 * Server-side only (call from getServerSideProps).
 * The config bundled in code is the base. With `CONFIG_SOURCE=api` the backend (MongoDB, seeded from config-product)
 * is asked for `/config/<portal>` on every request and its entries OVERRIDE the bundled ones key by key (routes, layouts, per-component translation strings and configurations); keys the
 * backend does not have keep the bundled value. If the API is down or unusable the bundled config is used as is.
 */
export const loadPortalConfig = async (portal: string, fallback: PortalConfig): Promise<PortalConfig> => {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL;
  const locale = process.env.NEXT_PUBLIC_LOCALE ?? 'en';
  const bundled: PortalConfig = { ...fallback, locale };
  if (process.env.CONFIG_SOURCE !== 'api' || !base) return bundled;

  try {
    const res = await fetch(`${base}/config/${portal}?locale=${encodeURIComponent(locale)}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const config = (await res.json()) as Partial<PortalConfig>;
    if (!config.routes || !config.layouts) throw new Error('response has no routes or layouts');
    return {
      routes: { ...fallback.routes, ...config.routes },
      layouts: { ...fallback.layouts, ...config.layouts },
      // strings and component configurations are bundled in the components, so there is no base here: overrides are applied by useTranslations
      locale,
      translations: config.translations ?? fallback.translations ?? {},
      configurations: config.configurations ?? fallback.configurations ?? {},
    };
  } catch (error) {
    logger.warn(`Config API unavailable for "${portal}", using bundled config`, String(error));
    return bundled;
  }
};

const normalize = (path: string) => (path.split(/[?#]/)[0].replace(/\/$/, '') || '/');

/** The route (a child of `root`) whose `path` equals `path`, if any. `path` must not contain the path prefix. */
export const matchRoute = (routes: SegmentsType, path: string) => {
  const target = normalize(path);
  const id = (routes['root']?.children ?? []).find((childId) => routes[childId] && normalize(routes[childId].path) === target);
  return id ? { id, ...routes[id] } : undefined;
};

/** For getServerSideProps: the URL without the path prefix (when the portal is served under one). */
export const stripPrefix = (url: string): string => {
  const prefix = process.env.PATH_BASED === 'true' ? (process.env.PATH_BASED_PREFIX ?? '') : '';
  return prefix && url.startsWith(prefix) ? url.slice(prefix.length) || '/' : url;
};
