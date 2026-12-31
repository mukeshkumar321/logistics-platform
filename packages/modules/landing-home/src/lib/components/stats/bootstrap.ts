import type { ComponentExportModel } from '@product/portal-sdk';
import { STATS_CONFIGURATION } from './stats.configuration';
import { Stats } from './stats.component';

export const STATS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Stats.Component',
  component: Stats,
  defaults: { configuration: STATS_CONFIGURATION },
};
