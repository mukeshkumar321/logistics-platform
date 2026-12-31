import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';
import { CustomerTrackingModule } from '@product/customer-tracking-module';
import { LandingHomeModule } from '@product/landing-home-module';

/** Register each business module (packages/modules/*) here. */
export const modules: AppModuleModel[] = [LandingHomeModule, CustomerTrackingModule];

export const configurations = getConfigurations(modules);
