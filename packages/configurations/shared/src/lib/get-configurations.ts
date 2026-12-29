import type {
  AppModuleModel,
  ComponentExportModel,
  ConfigurationExportModel,
} from '@product/portal-sdk';

export type ConfigurationsMap = Record<string, ConfigurationExportModel>;

const fromComponent = (component: ComponentExportModel): ConfigurationsMap => {
  const found: ConfigurationExportModel[] = [];
  if (component.defaults?.configuration) found.push(component.defaults.configuration);
  component.deps?.forEach((dep) => {
    if (dep.type === 'CONFIGURATION') found.push(dep);
    if (dep.type === 'COMPONENT') found.push(...Object.values(fromComponent(dep)));
  });
  return Object.fromEntries(found.map((c) => [c.id, c]));
};

export const getConfigurations = (modules: AppModuleModel[]): ConfigurationsMap => {
  const result: ConfigurationsMap = {};
  modules.forEach((m) =>
    m.exports.forEach((e) => {
      if (e.type === 'CONFIGURATION') result[e.id] = e;
      if (e.type === 'COMPONENT') Object.assign(result, fromComponent(e));
    }),
  );
  return result;
};
