import type { ComponentExportModel } from '@product/portal-sdk';
import { FEATURES_CONFIGURATION } from './features.configuration';
import { Features } from './features.component';
import translations from './features.translations.json';

export const FEATURES_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.Features.Component',
  component: Features,
  defaults: {
    configuration: FEATURES_CONFIGURATION,
    translations: { value: translations },
  },
};
