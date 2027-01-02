import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { emptyPageFallbackConfig } from './empty-page.configuration';
import fallbackTranslations from './empty-page.translations.json';
import { EmptyPage } from './empty-page.component';

export const EMPTY_PAGE_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.EmptyPage.Configuration',
  displayName: 'Empty Page',
  value: emptyPageFallbackConfig,
};

export const EMPTY_PAGE_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'Shared.EmptyPage.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const EMPTY_PAGE_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.EmptyPage.Component',
  component: EmptyPage,
  defaults: {
    configuration: EMPTY_PAGE_CONFIGURATION,
    translation: EMPTY_PAGE_TRANSLATIONS,
  },
};
