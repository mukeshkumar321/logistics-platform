import type { ActionConfig } from '@product/portal-sdk';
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

export type SidebarConfiguration = {
  collapsible: boolean;
  collapsedByDefault: boolean;
  collapsedOnRoutes: string[];
  toggleIcons: { collapse: IconConfig; expand: IconConfig };
  items: SidebarItem[];
};
