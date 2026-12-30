import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';
import { CustomerTrackingModule } from '@product/customer-tracking-module';

/** Register each business module (packages/modules/*) here. */
export const modules: AppModuleModel[] = [CustomerTrackingModule];

export const configurations = getConfigurations(modules);
