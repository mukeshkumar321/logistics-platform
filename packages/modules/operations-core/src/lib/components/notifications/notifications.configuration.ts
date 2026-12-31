import type { NotificationsConfiguration } from './notifications.types';

export const notificationsFallbackConfig: NotificationsConfiguration = {
  icon: { type: 'emoji', value: '🔔' },
  action: {
    type: 'navigate',
    target: 'OperationsNotifications.Notifications.Route',
  },
};
