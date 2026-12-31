import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsDispatchModule: AppModuleModel = {
  id: 'OperationsDispatch',
  title: 'Operations Dispatch',
  description: 'Assign drivers and vehicles to shipments (dispatch board)',
  exports: [COMING_SOON_COMPONENT],
};
