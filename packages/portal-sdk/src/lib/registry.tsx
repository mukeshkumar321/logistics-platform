import { useRouter } from 'next/router';
import type { CSSProperties } from 'react';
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
    const gap: CSSProperties = { display: 'flex', flexDirection: 'column', gap: layout.gap === 'none' ? 0 : 16 };
    return (
      <div style={gap}>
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
              <div key={el.id} style={{ color: '#b00' }}>Unknown component: {el.type}</div>
            );
          })}
      </div>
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
      <div style={{ fontFamily: 'system-ui, sans-serif' }}>
        {renderLayout(root?.props?.configuration as string | undefined)}
        <nav style={{ display: 'flex', gap: 16, padding: '12px 24px', borderBottom: '1px solid #ddd' }}>
          {routes.map((r) => (
            <a key={r.id} href={prefix + r.path}>{r.name ?? r.id}</a>
          ))}
        </nav>
        <main style={{ padding: 24 }}>
          {match ? renderLayout(match.props?.configuration as string | undefined) : <p>Select a page from the menu.</p>}
        </main>
      </div>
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
