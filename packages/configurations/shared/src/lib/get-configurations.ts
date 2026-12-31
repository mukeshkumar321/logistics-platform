import type {
  AppModuleModel,
  ConfigurationExportModel,
} from '@product/portal-sdk';

export type ConfigurationsMap = Record<string, ConfigurationExportModel>;

export const getConfigurations = (
  modules: AppModuleModel[],
): ConfigurationsMap => {
  const result: ConfigurationsMap = {};
  for (const { exports } of modules) {
    for (const item of exports) {
      if (item.type === 'CONFIGURATION') result[item.id] = item;
      if (item.type === 'COMPONENT' && item.defaults?.configuration)
        result[item.defaults.configuration.id] = item.defaults.configuration;
    }
  }
  return result;
};
