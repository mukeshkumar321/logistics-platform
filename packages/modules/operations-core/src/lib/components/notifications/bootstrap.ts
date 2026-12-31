import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { notificationsFallbackConfig } from './notifications.configuration';
import fallbackTranslations from './notifications.translations.json';
import { Notifications } from './notifications.component';

export const NOTIFICATIONS_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Notifications.Configuration',
  displayName: 'Notifications',
  value: notificationsFallbackConfig,
};

export const NOTIFICATIONS_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'OperationsCore.Notifications.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const NOTIFICATIONS_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Notifications.Component',
  component: Notifications,
  defaults: {
    configuration: NOTIFICATIONS_CONFIGURATION,
    translation: NOTIFICATIONS_TRANSLATIONS,
  },
};
