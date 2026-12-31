import type { IconConfig } from '../icon';

export type IconButtonProps = {
  icon: IconConfig;
  label: string;
  onClick?: () => void;
  badge?: number;
  variant?: 'plain' | 'floating';
};
