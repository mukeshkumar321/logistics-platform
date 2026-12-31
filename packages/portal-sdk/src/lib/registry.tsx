import { useRouter } from 'next/router';
import { Stack, Text } from '@product/shared-components';
import type { AppModuleModel, ComponentExportModel } from './module';
import type { SegmentsType } from './router';

type LayoutElement = { id: string; type: string; position?: number; configuration?: string };
type LayoutConfig = { elements?: LayoutElement[]; gap?: string };
type Layouts = Record<string, LayoutConfig>;

/**
 * TODO: replace with the real runtime (guards, permissions, params, datasources, translations).
 * Today: matches the URL to a route segment, then renders that route's layout elements by component id.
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

  const renderLayout = (key: string | undefined, depth = 0): JSX.Element | null => {
    const layout = key ? state.layouts[key] : undefined;
    if (!layout || depth > 5) return null;
    const registered = components();
    return (
      <Stack gap={layout.gap === 'none' ? 0 : 2}>
        {[...(layout.elements ?? [])]
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          .map((el) => {
            if (el.type === 'Layout' || el.type === 'RowLayout') {
              return <div key={el.id}>{renderLayout(el.configuration, depth + 1)}</div>;
            }
            const Component = registered[el.type]?.component;
            return Component ? (
              <Component key={el.id} />
            ) : (
              <Text key={el.id} error>Unknown component: {el.type}</Text>
            );
          })}
      </Stack>
    );
  };

  const PortalRenderer = () => {
    const { pathname, asPath } = useRouter();
    const prefix = process.env.PATH_BASED_PREFIX ?? '';
    const path = (asPath.split('?')[0].replace(prefix, '') || '/').replace(/\/$/, '') || '/';
    const root = state.routes['root'];
    const routes = (root?.children ?? []).map((id) => ({ id, ...state.routes[id] }));
    const match = routes.find((r) => (r.path.replace(/\/$/, '') || '/') === path);
    void pathname;

    return (
      <Stack>
        {renderLayout(root?.props?.configuration as string | undefined)}
        <Stack as="nav" direction="row" gap={2} px={3} py={1.5} divider>
          {routes.map((r) => (
            <a key={r.id} href={prefix + r.path}>{r.name ?? r.id}</a>
          ))}
        </Stack>
        <Stack as="main" px={3} py={3}>
          {match ? renderLayout(match.props?.configuration as string | undefined) : <Text>Select a page from the menu.</Text>}
        </Stack>
      </Stack>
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
    registerConfiguration({ routes, layouts }: { routes: SegmentsType; layouts: Layouts }) {
      state.routes = routes;
      state.layouts = layouts;
      return api;
    },
    PortalRenderer,
  };
  return api;
};
