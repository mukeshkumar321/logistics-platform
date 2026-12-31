import type { HeaderConfiguration } from './header.types';

export const headerFallbackConfig: HeaderConfiguration = {
  elements: [
    {
      id: 'OperationsCore.Brand',
      type: 'OperationsCore.Brand.Component',
      section: 'left',
      position: 0,
    },
    {
      id: 'OperationsCore.Notifications',
      type: 'OperationsCore.Notifications.Component',
      section: 'right',
      position: 0,
      permissions: ['authenticated'],
    },
    {
      id: 'OperationsCore.UserMenu',
      type: 'OperationsCore.UserMenu.Component',
      section: 'right',
      position: 1,
      permissions: ['authenticated'],
    },
  ],
};
