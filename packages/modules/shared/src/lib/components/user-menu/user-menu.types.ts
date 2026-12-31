import type { ActionConfig } from '@product/portal-sdk';
import type { IconConfig } from '@product/shared-components';

export type UserMenuItem = {
  key: string;
  position?: number;
  icon?: IconConfig;
  action: ActionConfig;
  emphasis?: boolean;
  permissions?: string[];
};
export type UserMenuConfiguration = {
  kebabIcon: IconConfig;
  items: UserMenuItem[];
};
