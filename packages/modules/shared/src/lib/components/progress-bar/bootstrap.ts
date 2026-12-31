import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { progressBarFallbackConfig } from './progress-bar.configuration';
import fallbackTranslations from './progress-bar.translations.json';
import { RouteProgressBar } from './progress-bar.component';

export const PROGRESS_BAR_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.ProgressBar.Configuration',
  displayName: 'Progress Bar',
  value: progressBarFallbackConfig,
};

export const PROGRESS_BAR_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'Shared.ProgressBar.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const PROGRESS_BAR_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.ProgressBar.Component',
  component: RouteProgressBar,
  defaults: {
    configuration: PROGRESS_BAR_CONFIGURATION,
    translation: PROGRESS_BAR_TRANSLATIONS,
  },
};
