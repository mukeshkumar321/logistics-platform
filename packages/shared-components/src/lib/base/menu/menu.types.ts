import type { ReactNode } from 'react';
import type { IconConfig } from '../icon';

export type MenuItemProps = {
  key: string;
  label: string;
  icon?: IconConfig;
  onSelect: () => void;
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
