import type { ComponentType } from 'react';

export type ConfigurationExportModel = { type: 'CONFIGURATION'; id: string; value?: unknown };
export type SchemaExportModel = { type: 'SCHEMA'; id: string; value?: unknown };
export type TranslationExportModel = { type: 'TRANSLATION'; id: string; locale?: string; value: Record<string, string> };
export type DatasourceExportModel = { type: 'DATASOURCE'; id: string; value: (...args: any[]) => Promise<unknown> };
export type ComponentExportModel = {
  type: 'COMPONENT';
  id: string;
  /** React component rendered when a layout element has `type: <id>`. */
  component?: ComponentType<any>;
  defaults?: { configuration?: ConfigurationExportModel; schema?: SchemaExportModel };
  deps?: Array<ConfigurationExportModel | ComponentExportModel | TranslationExportModel | DatasourceExportModel>;
};
export type ExportModel =
  | ConfigurationExportModel
  | SchemaExportModel
  | TranslationExportModel
  | DatasourceExportModel
  | ComponentExportModel;

/** What every `packages/modules/<module>` exports: `{ title, description, exports[] }`. */
export type AppModuleModel = {
  id?: string;
  title: string;
  description?: string;
  exports: ExportModel[];
};
