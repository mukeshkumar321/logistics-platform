import type { ActionConfig, LayoutElement } from '@product/portal-sdk';
import type { IconConfig } from '@product/shared-components';

export type SidebarItem = {
  key: string;
  label?: string;
  position?: number;
  icon?: IconConfig;
  target?: string;
  action?: ActionConfig;
  permissions?: string[];
  disabled?: boolean;
};

export type SidebarSlot = LayoutElement & { permissions?: string[] };

export type SidebarConfiguration = {
  collapsible: boolean;
  collapsedByDefault: boolean;
  collapsedOnRoutes: string[];
  toggleIcons: { collapse: IconConfig; expand: IconConfig };
  menuIcons: { open: IconConfig; close: IconConfig };
  top: SidebarSlot[];
  bottom: SidebarSlot[];
  items: SidebarItem[];
};
