import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsShipmentsModule: AppModuleModel = {
  id: 'OperationsShipments',
  title: 'Operations Shipments',
  description: 'Shipment management for operations / dispatchers',
  exports: [COMING_SOON_COMPONENT],
};
