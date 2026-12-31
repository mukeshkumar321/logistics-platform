import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { brandFallbackConfig } from './brand.configuration';
import fallbackTranslations from './brand.translations.json';
import { Brand } from './brand.component';

export const BRAND_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.Brand.Configuration',
  displayName: 'Brand',
  value: brandFallbackConfig,
};

export const BRAND_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'Shared.Brand.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const BRAND_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.Brand.Component',
  component: Brand,
  defaults: {
    configuration: BRAND_CONFIGURATION,
    translation: BRAND_TRANSLATIONS,
  },
};
