import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { statsFallbackConfig } from './stats.configuration';
import fallbackTranslations from './stats.translations.json';
import { Stats } from './stats.component';

export const STATS_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.Stats.Configuration',
  displayName: 'Stats',
  value: statsFallbackConfig,
};

export const STATS_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.Stats.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const STATS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Stats.Component',
  component: Stats,
  defaults: {
    configuration: STATS_CONFIGURATION,
    translation: STATS_TRANSLATIONS,
  },
};
