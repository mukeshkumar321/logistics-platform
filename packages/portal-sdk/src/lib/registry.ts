import type { AppModuleModel } from './module';

/** TODO: replace with the real runtime that resolves component ids and renders routes/layouts. */
export const registry = () => {
  const state: { options?: Record<string, unknown>; modules: AppModuleModel[] } = { modules: [] };
  const api = {
    init(options: Record<string, unknown>) {
      state.options = options;
      return api;
    },
    registerModules(modules: AppModuleModel[]) {
      state.modules = modules;
      return api;
    },
    PortalRenderer: () => null,
  };
  return api;
};
