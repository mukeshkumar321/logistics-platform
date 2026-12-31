import type { ComponentExportModel } from '@product/portal-sdk';
import { HOW_IT_WORKS_CONFIGURATION } from './how-it-works.configuration';
import { HowItWorks } from './how-it-works.component';

export const HOW_IT_WORKS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.HowItWorks.Component',
  component: HowItWorks,
  defaults: { configuration: HOW_IT_WORKS_CONFIGURATION },
};
