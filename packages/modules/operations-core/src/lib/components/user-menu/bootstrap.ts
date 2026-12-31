import type { ComponentExportModel } from '@product/portal-sdk';
import { USER_MENU_CONFIGURATION } from './user-menu.configuration';
import { UserMenu } from './user-menu.component';
import translations from './user-menu.translations.json';

export const USER_MENU_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.UserMenu.Component',
  component: UserMenu,
  defaults: { configuration: USER_MENU_CONFIGURATION, translations: { value: translations } },
};
