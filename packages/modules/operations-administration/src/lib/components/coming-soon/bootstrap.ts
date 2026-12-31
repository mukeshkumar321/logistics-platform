import type { ComponentExportModel } from '@product/portal-sdk';
import { COMING_SOON_CONFIGURATION } from './coming-soon.configuration';
import { ComingSoon } from './coming-soon.component';

export const COMING_SOON_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsAdministration.ComingSoon.Component',
  component: ComingSoon,
  defaults: { configuration: COMING_SOON_CONFIGURATION },
};
