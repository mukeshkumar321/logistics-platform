import type { ComponentExportModel } from '@product/portal-sdk';
import { LANDING_HEADER_CONFIGURATION } from './landing-header.configuration';
import { LandingHeader } from './landing-header.component';
import translations from './landing-header.translations.json';

export const LANDING_HEADER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.LandingHeader.Component',
  component: LandingHeader,
  defaults: {
    configuration: LANDING_HEADER_CONFIGURATION,
    translations: { value: translations },
  },
};
