import type { AppModuleModel } from '@product/portal-sdk';
import { LANDING_HEADER_COMPONENT } from './lib/components/landing-header/bootstrap';
import { HERO_COMPONENT } from './lib/components/hero/bootstrap';
import { STATS_COMPONENT } from './lib/components/stats/bootstrap';
import { FEATURES_COMPONENT } from './lib/components/features/bootstrap';
import { HOW_IT_WORKS_COMPONENT } from './lib/components/how-it-works/bootstrap';
import { TRACK_SHIPMENT_COMPONENT } from './lib/components/track-shipment/bootstrap';
import { LANDING_FOOTER_COMPONENT } from './lib/components/landing-footer/bootstrap';

export const LandingHomeModule: AppModuleModel = {
  id: 'LandingHome',
  title: 'Landing Home',
  description:
    'Public marketing site: hero, features, how it works, public tracking and footer',
  exports: [
    LANDING_HEADER_COMPONENT,
    HERO_COMPONENT,
    STATS_COMPONENT,
    FEATURES_COMPONENT,
    HOW_IT_WORKS_COMPONENT,
    TRACK_SHIPMENT_COMPONENT,
    LANDING_FOOTER_COMPONENT,
  ],
};
