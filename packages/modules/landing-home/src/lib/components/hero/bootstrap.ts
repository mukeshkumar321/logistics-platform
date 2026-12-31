import type { ComponentExportModel } from '@product/portal-sdk';
import { HERO_CONFIGURATION } from './hero.configuration';
import { Hero } from './hero.component';
import translations from './hero.translations.json';
import deDeStrings from './hero.translations.de-de.json';

export const HERO_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Hero.Component',
  component: Hero,
  defaults: {
    configuration: HERO_CONFIGURATION,
    translations: { value: translations, locales: { 'de-de': deDeStrings } },
  },
};
