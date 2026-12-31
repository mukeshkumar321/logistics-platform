import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { landingHeaderFallbackConfig } from './landing-header.configuration';
import fallbackTranslations from './landing-header.translations.json';
import { LandingHeader } from './landing-header.component';

export const LANDING_HEADER_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.LandingHeader.Configuration',
  displayName: 'Landing Header',
  value: landingHeaderFallbackConfig,
};

export const LANDING_HEADER_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.LandingHeader.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const LANDING_HEADER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.LandingHeader.Component',
  component: LandingHeader,
  defaults: {
    configuration: LANDING_HEADER_CONFIGURATION,
    translation: LANDING_HEADER_TRANSLATIONS,
  },
};
