import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { howItWorksFallbackConfig } from './how-it-works.configuration';
import fallbackTranslations from './how-it-works.translations.json';
import { HowItWorks } from './how-it-works.component';

export const HOW_IT_WORKS_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.HowItWorks.Configuration',
  displayName: 'How It Works',
  value: howItWorksFallbackConfig,
};

export const HOW_IT_WORKS_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.HowItWorks.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const HOW_IT_WORKS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.HowItWorks.Component',
  component: HowItWorks,
  defaults: {
    configuration: HOW_IT_WORKS_CONFIGURATION,
    translation: HOW_IT_WORKS_TRANSLATIONS,
  },
};
