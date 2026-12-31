import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { heroFallbackConfig } from './hero.configuration';
import fallbackTranslations from './hero.translations.json';
import deDeTranslations from './hero.translations.de-de.json';
import { Hero } from './hero.component';

export const HERO_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.Hero.Configuration',
  displayName: 'Hero',
  value: heroFallbackConfig,
};

export const HERO_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.Hero.Translations',
  value: {
    fallback: fallbackTranslations,
    'de-de': deDeTranslations,
  },
};

export const HERO_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Hero.Component',
  component: Hero,
  defaults: {
    configuration: HERO_CONFIGURATION,
    translation: HERO_TRANSLATIONS,
  },
};
