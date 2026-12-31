import type { ComponentExportModel } from '@product/portal-sdk';
import { SIDEBAR_CONFIGURATION } from './sidebar.configuration';
import { Sidebar } from './sidebar.component';
import translations from './sidebar.translations.json';

export const SIDEBAR_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Sidebar.Component',
  component: Sidebar,
  defaults: { configuration: SIDEBAR_CONFIGURATION, translations: { value: translations } },
};
