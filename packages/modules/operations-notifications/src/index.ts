import type { AppModuleModel } from '@product/portal-sdk';
import { COMING_SOON_COMPONENT } from './lib/components/coming-soon/bootstrap';

export const OperationsNotificationsModule: AppModuleModel = {
  id: 'OperationsNotifications',
  title: 'Operations Notifications',
  description: 'Notification preferences and delivery history',
  exports: [COMING_SOON_COMPONENT],
};
