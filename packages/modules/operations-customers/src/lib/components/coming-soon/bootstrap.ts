import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { comingSoonFallbackConfig } from './coming-soon.configuration';
import fallbackTranslations from './coming-soon.translations.json';
import { ComingSoon } from './coming-soon.component';

export const COMING_SOON_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCustomers.ComingSoon.Configuration',
  displayName: 'Coming Soon',
  value: comingSoonFallbackConfig,
};

export const COMING_SOON_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'OperationsCustomers.ComingSoon.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const COMING_SOON_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCustomers.ComingSoon.Component',
  component: ComingSoon,
  defaults: {
    configuration: COMING_SOON_CONFIGURATION,
    translation: COMING_SOON_TRANSLATIONS,
  },
};
