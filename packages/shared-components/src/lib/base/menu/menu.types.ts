import type { ReactNode } from 'react';
import type { IconConfig } from '../icon';

export type MenuItemProps = {
  key: string;
  label: string;
  icon?: IconConfig;
  onSelect: () => void;
  disabled?: boolean;
};

export type MenuProps = {
  trigger: ReactNode;
  label: string;
  items: MenuItemProps[];
};
