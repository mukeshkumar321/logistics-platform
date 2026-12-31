import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { featuresFallbackConfig } from './features.configuration';
import fallbackTranslations from './features.translations.json';
import { Features } from './features.component';

export const FEATURES_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.Features.Configuration',
  displayName: 'Features',
  value: featuresFallbackConfig,
};

export const FEATURES_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.Features.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const FEATURES_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Features.Component',
  component: Features,
  defaults: {
    configuration: FEATURES_CONFIGURATION,
    translation: FEATURES_TRANSLATIONS,
  },
};
