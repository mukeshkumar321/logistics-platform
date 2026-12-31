import type { ComponentExportModel } from '@product/portal-sdk';
import { LANDING_FOOTER_CONFIGURATION } from './landing-footer.configuration';
import { LandingFooter } from './landing-footer.component';
import translations from './landing-footer.translations.json';

export const LANDING_FOOTER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.LandingFooter.Component',
  component: LandingFooter,
  defaults: {
    configuration: LANDING_FOOTER_CONFIGURATION,
    translations: { value: translations },
  },
};
