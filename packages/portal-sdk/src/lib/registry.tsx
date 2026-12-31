import { Fragment } from 'react';
import Link from 'next/link';
import { Stack } from '@product/shared-components';
import type { AppModuleModel, ComponentExportModel } from './module';
import { matchRoute, type Layouts, type PortalConfig } from './config';
import type { SegmentsType } from './router';
import { usePortalPath } from './navigation';
import { ConfigOverridesProvider } from './overrides';
import { DocumentTitle, NotFoundMessage, UnknownComponentMessage } from './portal-ui';

/**
 * TODO: replace with the real runtime (guards, permissions, params, datasources, translations).
 * Today: matches the URL to a route segment, then renders that route's layout elements by component id.
 *
 * Config comes from the page's `portalConfig` prop (loaded per request by `loadPortalConfig`) and falls back to
 * what was registered at startup with `registerConfiguration`.
 */
export const registry = () => {
  const state: {
    options?: Record<string, unknown>;
    modules: AppModuleModel[];
    routes: SegmentsType;
    layouts: Layouts;
  } = { modules: [], routes: {}, layouts: {} };

  const components = () => {
    const map: Record<string, ComponentExportModel> = {};
    state.modules.forEach((m) =>
      m.exports.forEach((e) => {
        if (e.type === 'COMPONENT') map[e.id] = e;
      }),
    );
    return map;
  };

  /** True when the layout (or a nested one) has an `Outlet` element, i.e. the config defines the app shell. */
  const hasOutlet = (layouts: Layouts, key: string | undefined, depth = 0): boolean =>
    !!key &&
    depth <= 5 &&
    (layouts[key]?.elements ?? []).some(
      (el) => el.type === 'Outlet' || ((el.type === 'Layout' || el.type === 'RowLayout') && hasOutlet(layouts, el.configuration, depth + 1)),
    );

  const renderLayout = (layouts: Layouts, key: string | undefined, outlet: JSX.Element | null, depth = 0): JSX.Element | null => {
    const layout = key ? layouts[key] : undefined;
    if (!layout || depth > 5) return null;
    const registered = components();
    return (
      <Stack
        gap={layout.gap === 'none' ? 0 : 2}
        direction={layout.direction}
        grow={layout.grow}
        fullHeight={layout.fullHeight}
      >
        {[...(layout.elements ?? [])]
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          .map((el) => {
            if (el.type === 'Outlet') return <Fragment key={el.id}>{outlet}</Fragment>;
            if (el.type === 'Layout' || el.type === 'RowLayout') {
              return <Fragment key={el.id}>{renderLayout(layouts, el.configuration, outlet, depth + 1)}</Fragment>;
            }
            const Component = registered[el.type]?.component;
            return Component ? (
              <Component key={el.id} />
            ) : (
              <UnknownComponentMessage key={el.id} type={el.type} />
            );
          })}
      </Stack>
    );
  };

  const PortalRenderer = ({ portalConfig }: { portalConfig?: PortalConfig }) => {
    const { path, prefix } = usePortalPath();
    const routeMap = portalConfig?.routes ?? state.routes;
    const layouts = portalConfig?.layouts ?? state.layouts;
    const root = routeMap['root'];
    const routes = (root?.children ?? []).map((id) => ({ id, ...routeMap[id] }));
    const match = matchRoute(routeMap, path);

    // Page chrome: set `navigation: false` / `fullWidth: true` in the matched route's props (or on root for every page).
    const pageProps = { ...root?.props, ...match?.props };
    const showNav = pageProps.navigation !== false;
    const fullWidth = pageProps.fullWidth === true;

    const rootKey = root?.props?.configuration as string | undefined;
    const siteTitle = typeof root?.props?.title === 'string' ? root.props.title : undefined;
    const titleOverride = typeof match?.props?.title === 'string' ? match.props.title : undefined;
    const page = match ? renderLayout(layouts, match.props?.configuration as string | undefined, null) : <NotFoundMessage />;

    // App shell defined by config: the root layout contains an `Outlet` where the page goes (header, sidebar, …).
    if (hasOutlet(layouts, rootKey)) {
      const outlet = (
        <Stack as="main" grow px={fullWidth ? 0 : 3} py={fullWidth ? 0 : 3}>
          {page}
        </Stack>
      );
      return (
        <ConfigOverridesProvider overrides={portalConfig}>
          <DocumentTitle route={match && { id: match.id, name: match.name, titleOverride }} siteTitle={siteTitle} />
          {renderLayout(layouts, rootKey, outlet)}
        </ConfigOverridesProvider>
      );
    }

    // No shell in config: root layout, a simple top menu built from the routes, then the page.
    return (
      <ConfigOverridesProvider overrides={portalConfig}>
        <DocumentTitle route={match && { id: match.id, name: match.name, titleOverride }} siteTitle={siteTitle} />
        <Stack>
          {renderLayout(layouts, rootKey, null)}
          {showNav && (
            <Stack as="nav" direction="row" gap={2} px={3} py={1.5} divider>
              {routes.map((r) => (
                <Link key={r.id} href={prefix + r.path}>{r.name ?? r.id}</Link>
              ))}
            </Stack>
          )}
          <Stack as="main" px={fullWidth ? 0 : 3} py={fullWidth ? 0 : 3}>
            {page}
          </Stack>
        </Stack>
      </ConfigOverridesProvider>
    );
  };

  const api = {
    init(options: Record<string, unknown>) {
      state.options = options;
      return api;
    },
    registerModules(modules: AppModuleModel[]) {
      state.modules = modules;
      return api;
    },
    registerConfiguration({ routes, layouts }: PortalConfig) {
      state.routes = routes;
      state.layouts = layouts;
      return api;
    },
    PortalRenderer,
  };
  return api;
};
