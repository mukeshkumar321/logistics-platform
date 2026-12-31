import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';
import { SharedModule } from '@product/shared-module';
import { CustomerTrackingModule } from '@product/customer-tracking-module';
import { LandingHomeModule } from '@product/landing-home-module';

export const modules: AppModuleModel[] = [
  SharedModule,
  LandingHomeModule,
  CustomerTrackingModule,
];

export const configurations = getConfigurations(modules);
