import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';
import { OperationsShipmentsModule } from '@product/operations-shipments-module';

/** Register each business module (packages/modules/*) here. */
export const modules: AppModuleModel[] = [OperationsShipmentsModule];

export const configurations = getConfigurations(modules);
