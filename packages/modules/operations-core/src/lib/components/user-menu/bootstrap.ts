import type {
  ComponentExportModel,
  ConfigurationExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { userMenuFallbackConfig } from './user-menu.configuration';
import fallbackTranslations from './user-menu.translations.json';
import { UserMenu } from './user-menu.component';

export const USER_MENU_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.UserMenu.Configuration',
  displayName: 'User Menu',
  value: userMenuFallbackConfig,
};

export const USER_MENU_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'OperationsCore.UserMenu.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const USER_MENU_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.UserMenu.Component',
  component: UserMenu,
  defaults: {
    configuration: USER_MENU_CONFIGURATION,
    translation: USER_MENU_TRANSLATIONS,
  },
};
