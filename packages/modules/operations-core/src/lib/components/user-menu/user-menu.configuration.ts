import type { UserMenuConfiguration } from './user-menu.types';

export const userMenuFallbackConfig: UserMenuConfiguration = {
  kebabIcon: { type: 'emoji', value: '⋮' },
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
      key: 'profile',
      position: 1,
      icon: { type: 'emoji', value: '👤' },
      action: { type: 'event', name: 'profile:open' },
    },
    {
      key: 'faq',
      position: 2,
      icon: { type: 'emoji', value: '❓' },
      action: { type: 'event', name: 'faq:open' },
    },
    {
      key: 'logout',
      position: 3,
      emphasis: true,
      action: { type: 'logout' },
    },
  ],
};
