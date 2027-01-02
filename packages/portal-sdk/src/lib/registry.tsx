import { Fragment, useMemo } from 'react';
import Link from 'next/link';
import { logger } from '@product/logger';
import { Container } from '@product/shared-components';
import {
  RegistryContext,
  Slot,
  type ComponentRegistry,
} from './component-scope';
import { matchRoute, type Layouts, type PortalConfig } from './config';
import type { AppModuleModel } from './module';
import { usePortalPath } from './navigation';
import { ConfigOverridesProvider } from './overrides';
import { usePortalDebug } from './portal-debug';
import {
  DocumentTitle,
  NOT_FOUND_LAYOUT_KEY,
  NotFoundMessage,
} from './portal-ui';
import type { SegmentsType } from './router';

const buildRegistry = (modules: AppModuleModel[]): ComponentRegistry => {
  const registry: ComponentRegistry = {
    components: {},
    configurations: {},
    datasources: {},
  };
  for (const { exports } of modules) {
    for (const item of exports) {
      if (item.type === 'COMPONENT') {
        registry.components[item.id] = item;
        const { configuration, datasource } = item.defaults ?? {};
        if (configuration)
          registry.configurations[configuration.id] = configuration.value;
        if (datasource) registry.datasources[datasource.id] = datasource.value;
      } else if (item.type === 'CONFIGURATION')
        registry.configurations[item.id] = item.value;
      else if (item.type === 'DATASOURCE')
        registry.datasources[item.id] = item.value;
    }
  }
  return registry;
};

const hasOutlet = (
  layouts: Layouts,
  key: string | undefined,
  depth = 0,
): boolean =>
  !!key &&
  depth <= 5 &&
  (layouts[key]?.elements ?? []).some(
    (el) =>
      el.type === 'Outlet' ||
      ((el.type === 'Layout' || el.type === 'RowLayout') &&
        hasOutlet(layouts, el.configuration, depth + 1)),
  );

const warned = new Set<string>();
const warnOnce = (message: string) => {
  if (warned.has(message)) return;
  warned.add(message);
  logger.warn(message);
};

const renderLayout = (
  layouts: Layouts,
  key: string | undefined,
  outlet: JSX.Element | null,
  depth = 0,
): JSX.Element | null => {
  const layout = key ? layouts[key] : undefined;
  if (depth > 5) {
    warnOnce(`Layout nesting deeper than 5 at "${key}", skipped`);
    return null;
  }
  if (!layout) {
    if (key) warnOnce(`Layout "${key}" not found in config`);
    return null;
  }
  return (
    <Container
      gap={layout.gap === 'none' ? 0 : 2}
      direction={layout.direction}
      grow={layout.grow}
      fullHeight={layout.fullHeight}
      stackBelow={layout.stackBelow}
    >
      {[...(layout.elements ?? [])]
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
        .map((el) => {
          if (el.type === 'Outlet')
            return <Fragment key={el.id}>{outlet}</Fragment>;
          if (el.type === 'Layout' || el.type === 'RowLayout') {
            return (
              <Fragment key={el.id}>
                {renderLayout(layouts, el.configuration, outlet, depth + 1)}
              </Fragment>
            );
          }
          return <Slot key={el.id} element={el} />;
        })}
    </Container>
  );
};

export const registry = () => {
  const state: {
    options?: Record<string, unknown>;
    modules: AppModuleModel[];
    routes: SegmentsType;
    layouts: Layouts;
    configurations: Record<string, unknown>;
  } = {
    modules: [],
    routes: {},
    layouts: {},
    configurations: {},
  };
  let componentRegistry: ComponentRegistry | undefined;

  const PortalRenderer = ({
    portalConfig,
  }: {
    portalConfig?: PortalConfig;
  }) => {
    const { path, prefix } = usePortalPath();
    const routeMap = portalConfig?.routes ?? state.routes;
    const layouts = portalConfig?.layouts ?? state.layouts;
    const config = useMemo(
      () => ({
        ...portalConfig,
        routes: routeMap,
        configurations: portalConfig?.configurations ?? state.configurations,
      }),
      [portalConfig, routeMap],
    );
    componentRegistry ??= buildRegistry(state.modules);

    const root = routeMap['root'];
    const routes = (root?.children ?? [])
      .map((id) => ({ id, ...routeMap[id] }))
      .filter((r) => r.isActive !== false);
    const match = matchRoute(routeMap, path);

    const pageProps = { ...root?.props, ...match?.props };
    const showNav = pageProps.navigation !== false;
    const fullWidth = pageProps.fullWidth === true;

    const rootKey = root?.props?.configuration as string | undefined;
    const pageKey = match?.props?.configuration as string | undefined;
    usePortalDebug({
      config: config,
      layouts: layouts,
      registry: componentRegistry,
      route: match && {
        id: match.id,
        path: match.path,
        name: match.name,
        props: match.props,
      },
      routes: routeMap,
      pageLayoutKey: pageKey,
      shellLayoutKey: rootKey,
      pathname: path,
    });
    const siteTitle =
      typeof root?.props?.title === 'string' ? root.props.title : undefined;
    const titleOverride =
      typeof match?.props?.title === 'string' ? match.props.title : undefined;
    const page = match ? (
      renderLayout(
        layouts,
        match.props?.configuration as string | undefined,
        null,
      )
    ) : layouts[NOT_FOUND_LAYOUT_KEY] ? (
      renderLayout(layouts, NOT_FOUND_LAYOUT_KEY, null)
    ) : (
      <NotFoundMessage />
    );
    const title = (
      <DocumentTitle
        route={match && { id: match.id, name: match.name, titleOverride }}
        siteTitle={siteTitle}
      />
    );

    const shell = hasOutlet(layouts, rootKey);
    const outlet = (
      <Container
        as="main"
        grow={shell}
        px={fullWidth ? 0 : 3}
        py={fullWidth ? 0 : 3}
      >
        {page}
      </Container>
    );

    return (
      <RegistryContext.Provider value={componentRegistry}>
        <ConfigOverridesProvider overrides={config}>
          {title}
          {shell ? (
            renderLayout(layouts, rootKey, outlet)
          ) : (
            <Container>
              {renderLayout(layouts, rootKey, null)}
              {showNav && (
                <Container
                  as="nav"
                  direction="row"
                  gap={2}
                  px={3}
                  py={1.5}
                  divider
                >
                  {routes.map((r) => (
                    <Link key={r.id} href={prefix + r.path}>
                      {r.name ?? r.id}
                    </Link>
                  ))}
                </Container>
              )}
              {outlet}
            </Container>
          )}
        </ConfigOverridesProvider>
      </RegistryContext.Provider>
    );
  };

  const api = {
    init(options: Record<string, unknown>) {
      state.options = options;
      return api;
    },
    registerModules(modules: AppModuleModel[]) {
      state.modules = modules;
      componentRegistry = undefined;
      return api;
    },
    registerConfiguration({ routes, layouts, configurations }: PortalConfig) {
      state.routes = routes;
      state.layouts = layouts;
      state.configurations = configurations ?? {};
      return api;
    },
    PortalRenderer,
  };
  return api;
};
