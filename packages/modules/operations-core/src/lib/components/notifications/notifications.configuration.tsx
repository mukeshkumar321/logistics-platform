import type { ActionConfig } from '@product/portal-sdk';
import type { ConfigurationExportModel } from '@product/portal-sdk';
import type { IconConfig } from '@product/shared-components';

export type NotificationsConfiguration = { icon: IconConfig; action: ActionConfig };

export const NOTIFICATIONS_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Notifications.Configuration',
  value: {
    icon: { type: 'emoji', value: '🔔' },
    action: { type: 'navigate', target: 'OperationsNotifications.Notifications.Route' },
  } satisfies NotificationsConfiguration,
};
