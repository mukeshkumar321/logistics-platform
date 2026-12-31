import type { ComponentExportModel } from '@product/portal-sdk';
import { FEATURES_CONFIGURATION } from './features.configuration';
import { Features } from './features.component';

export const FEATURES_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Features.Component',
  component: Features,
  defaults: { configuration: FEATURES_CONFIGURATION },
};
