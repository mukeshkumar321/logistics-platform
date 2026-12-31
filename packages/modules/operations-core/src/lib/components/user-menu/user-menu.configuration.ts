import type { UserMenuConfiguration } from './user-menu.types';

export const userMenuFallbackConfig: UserMenuConfiguration = {
  items: [
    {
      key: 'settings',
      position: 0,
      icon: { type: 'emoji', value: '⚙️' },
      action: {
        type: 'navigate',
        target: 'OperationsAdministration.Administration.Route',
      },
    },
    {
      key: 'logout',
      position: 1,
      icon: { type: 'emoji', value: '🚪' },
      action: { type: 'logout' },
    },
  ],
};
