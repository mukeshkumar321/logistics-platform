import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { notFoundFallbackConfig } from './not-found.configuration';
import fallbackTranslations from './not-found.translations.json';
import { NotFound } from './not-found.component';

export const NOT_FOUND_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.NotFound.Configuration',
  displayName: 'Not Found',
  value: notFoundFallbackConfig,
};

export const NOT_FOUND_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'Shared.NotFound.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const NOT_FOUND_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.NotFound.Component',
  component: NotFound,
  defaults: {
    configuration: NOT_FOUND_CONFIGURATION,
    translation: NOT_FOUND_TRANSLATIONS,
  },
};
