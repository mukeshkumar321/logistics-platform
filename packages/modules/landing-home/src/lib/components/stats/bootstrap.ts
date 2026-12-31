import type { ComponentExportModel } from '@product/portal-sdk';
import { STATS_CONFIGURATION } from './stats.configuration';
import { Stats } from './stats.component';
import translations from './stats.translations.json';

export const STATS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Stats.Component',
  component: Stats,
  defaults: {
    configuration: STATS_CONFIGURATION,
    translations: { value: translations },
  },
};
