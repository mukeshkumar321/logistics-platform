import type { UserMenuConfiguration } from './user-menu.types';

export const userMenuFallbackConfig: UserMenuConfiguration = {
  kebabIcon: { type: 'svg', name: 'ellipsis-vertical' },
  items: [
    {
      key: 'profile',
      position: 0,
      icon: { type: 'svg', name: 'user' },
      action: { type: 'event', name: 'profile:open' },
    },
    {
      key: 'faq',
      position: 1,
      icon: { type: 'svg', name: 'circle-help' },
      action: { type: 'event', name: 'faq:open' },
    },
    {
      key: 'logout',
      position: 2,
      emphasis: true,
      action: { type: 'logout' },
    },
  ],
};
