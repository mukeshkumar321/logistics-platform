import type { ComponentType } from 'react';

export type ConfigurationExportModel = {
  type: 'CONFIGURATION';
  id: string;
  displayName?: string;
  value?: unknown;
};
export type SchemaExportModel = { type: 'SCHEMA'; id: string; value?: unknown };
export type TranslationStrings = Record<string, string>;
export type TranslationExportModel = {
  type: 'TRANSLATION';
  id: string;
  value: { fallback: TranslationStrings } & Record<string, TranslationStrings>;
};
export type DatasourceFn<Params = never, Result = unknown> = (
  params: Params,
) => Promise<Result>;
export type DatasourceExportModel = {
  type: 'DATASOURCE';
  id: string;
  value: DatasourceFn;
};

export type ComponentDefaults = {
  configuration?: ConfigurationExportModel;
  schema?: SchemaExportModel;
  translation?: TranslationExportModel;
  datasource?: DatasourceExportModel;
};

export type ComponentProps = { id: string };

export type ComponentExportModel = {
  type: 'COMPONENT';
  id: string;
  component?: ComponentType<ComponentProps>;
  defaults?: ComponentDefaults;
};
export type ExportModel =
  | ConfigurationExportModel
  | SchemaExportModel
  | TranslationExportModel
  | DatasourceExportModel
  | ComponentExportModel;

export type AppModuleModel = {
  id?: string;
  title: string;
  description?: string;
  exports: ExportModel[];
};
