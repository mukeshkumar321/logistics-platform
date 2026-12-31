import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsDashboardModule: AppModuleModel = {
  id: 'OperationsDashboard',
  title: 'Operations Dashboard',
  description:
    'Operational summary: shipment counts by status, overdue deliveries',
  exports: [COMING_SOON_COMPONENT],
};
