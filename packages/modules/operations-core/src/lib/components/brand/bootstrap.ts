import type { ComponentExportModel } from '@product/portal-sdk';
import { BRAND_CONFIGURATION } from './brand.configuration';
import { Brand } from './brand.component';
import translations from './brand.translations.json';

export const BRAND_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Brand.Component',
  component: Brand,
  defaults: { configuration: BRAND_CONFIGURATION, translations: { value: translations } },
};
