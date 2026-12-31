import type { ComponentExportModel } from '@product/portal-sdk';
import { HERO_CONFIGURATION } from './hero.configuration';
import { Hero } from './hero.component';

export const HERO_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Hero.Component',
  component: Hero,
  defaults: { configuration: HERO_CONFIGURATION },
};
