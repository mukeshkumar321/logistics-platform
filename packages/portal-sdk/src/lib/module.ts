export type ConfigurationExportModel = { type: 'CONFIGURATION'; id: string; value?: unknown };
export type SchemaExportModel = { type: 'SCHEMA'; id: string; value?: unknown };
export type ComponentExportModel = {
  type: 'COMPONENT';
  id: string;
  defaults?: { configuration?: ConfigurationExportModel; schema?: SchemaExportModel };
  deps?: Array<ConfigurationExportModel | ComponentExportModel>;
};
export type ExportModel = ConfigurationExportModel | SchemaExportModel | ComponentExportModel;

/** What every `packages/modules/<module>` exports: `{ title, description, exports[] }`. */
export type AppModuleModel = {
  id?: string;
  title: string;
  description?: string;
  exports: ExportModel[];
};
