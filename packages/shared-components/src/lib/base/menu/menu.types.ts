import type { ReactNode } from 'react';
import type { IconConfig } from '../icon';

export type MenuItemProps = {
  key: string;
  label: string;
  icon?: IconConfig;
  /** Runs when the item is chosen (optional for link items). */
  onSelect?: () => void;
  /** Makes the item a native link (anchor, middle click and right click work). */
  href?: string;
  disabled?: boolean;
  emphasis?: boolean;
};

export type MenuProps = {
  trigger: ReactNode;
  label: string;
  items: MenuItemProps[];
  placement?: 'bottom-end' | 'top-start';
  fullWidth?: boolean;
};
