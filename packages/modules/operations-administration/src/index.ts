import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsAdministrationModule: AppModuleModel = {
  id: 'OperationsAdministration',
  title: 'Operations Administration',
  description: 'Users, roles and tenant settings',
  exports: [COMING_SOON_COMPONENT],
};
