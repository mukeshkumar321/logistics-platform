import type { SidebarConfiguration } from './sidebar.types';
import type { IconConfig } from '@product/shared-components';

const emoji = (value: string): IconConfig => ({ type: 'emoji', value });

export const sidebarFallbackConfig: SidebarConfiguration = {
  collapsible: true,
  collapsedByDefault: false,
  collapsedOnRoutes: [],
  toggleIcons: { collapse: emoji('«'), expand: emoji('»') },
  menuIcons: { open: emoji('☰'), close: emoji('✕') },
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
