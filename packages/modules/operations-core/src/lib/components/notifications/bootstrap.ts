import type { ComponentExportModel } from '@product/portal-sdk';
import { NOTIFICATIONS_CONFIGURATION } from './notifications.configuration';
import { Notifications } from './notifications.component';
import translations from './notifications.translations.json';

export const NOTIFICATIONS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Notifications.Component',
  component: Notifications,
  defaults: { configuration: NOTIFICATIONS_CONFIGURATION, translations: { value: translations } },
};
