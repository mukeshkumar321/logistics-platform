import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { sidebarFallbackConfig } from './sidebar.configuration';
import fallbackTranslations from './sidebar.translations.json';
import { Sidebar } from './sidebar.component';

export const SIDEBAR_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.Sidebar.Configuration',
  displayName: 'Sidebar',
  value: sidebarFallbackConfig,
};

export const SIDEBAR_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'Shared.Sidebar.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const SIDEBAR_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.Sidebar.Component',
  component: Sidebar,
  defaults: {
    configuration: SIDEBAR_CONFIGURATION,
    translation: SIDEBAR_TRANSLATIONS,
  },
};
