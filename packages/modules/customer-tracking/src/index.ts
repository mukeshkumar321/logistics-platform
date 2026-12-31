import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const CustomerTrackingModule: AppModuleModel = {
  id: 'CustomerTracking',
  title: 'Customer Tracking',
  description: 'Shipment tracking for customers',
  exports: [COMING_SOON_COMPONENT],
};
