import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsCustomersModule: AppModuleModel = {
  id: 'OperationsCustomers',
  title: 'Operations Customers',
  description: 'Customer accounts',
  exports: [COMING_SOON_COMPONENT],
};
