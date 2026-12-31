import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { landingFooterFallbackConfig } from './landing-footer.configuration';
import fallbackTranslations from './landing-footer.translations.json';
import { LandingFooter } from './landing-footer.component';

export const LANDING_FOOTER_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.LandingFooter.Configuration',
  displayName: 'Landing Footer',
  value: landingFooterFallbackConfig,
};

export const LANDING_FOOTER_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.LandingFooter.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const LANDING_FOOTER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.LandingFooter.Component',
  component: LandingFooter,
  defaults: {
    configuration: LANDING_FOOTER_CONFIGURATION,
    translation: LANDING_FOOTER_TRANSLATIONS,
  },
};
