import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsReportsModule: AppModuleModel = {
  id: 'OperationsReports',
  title: 'Operations Reports',
  description: 'Operational reporting',
  exports: [COMING_SOON_COMPONENT],
};
