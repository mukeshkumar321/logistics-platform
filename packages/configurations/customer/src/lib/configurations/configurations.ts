import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';

/** Register each business module (packages/modules/*) here. */
export const modules: AppModuleModel[] = [];

export const configurations = getConfigurations(modules);
