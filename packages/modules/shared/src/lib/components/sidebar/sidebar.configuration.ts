import type { SidebarConfiguration } from './sidebar.types';
import type { IconName } from '@product/shared-components';

const svg = (name: IconName) => ({ type: 'svg' as const, name });

export const sidebarFallbackConfig: SidebarConfiguration = {
  collapsible: true,
  collapsedByDefault: false,
  collapsedOnRoutes: [],
  toggleIcons: {
    collapse: svg('chevrons-left'),
    expand: svg('chevrons-right'),
  },
  menuIcons: { open: svg('menu'), close: svg('x') },
  top: [
    {
      id: 'Shared.Brand',
      type: 'Shared.Brand.Component',
      position: 0,
    },
  ],
  bottom: [
    {
      id: 'Shared.UserMenu',
      type: 'Shared.UserMenu.Component',
      position: 0,
      permissions: ['authenticated'],
    },
  ],
  items: [],
};
