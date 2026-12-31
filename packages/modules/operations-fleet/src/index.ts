import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsFleetModule: AppModuleModel = {
  id: 'OperationsFleet',
  title: 'Operations Fleet',
  description: 'Drivers and vehicles',
  exports: [COMING_SOON_COMPONENT],
};
