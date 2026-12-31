import type { ActionConfig, ConfigurationExportModel } from '@product/portal-sdk';
import type { IconConfig } from '@product/shared-components';

export type UserMenuItem = { key: string; position?: number; icon?: IconConfig; action: ActionConfig; permissions?: string[] };
export type UserMenuConfiguration = { items: UserMenuItem[] };

export const USER_MENU_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.UserMenu.Configuration',
  value: {
    items: [
      { key: 'settings', position: 0, icon: { type: 'emoji', value: '⚙️' }, action: { type: 'navigate', target: 'OperationsAdministration.Administration.Route' } },
      { key: 'logout', position: 1, icon: { type: 'emoji', value: '🚪' }, action: { type: 'logout' } },
    ],
  } satisfies UserMenuConfiguration,
};
