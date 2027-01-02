import type { ReactNode } from 'react';

export type IconBadgeProps = {
  children: ReactNode;
  size?: 'small' | 'medium';
  /** `error` uses the theme's error colour. */
  tone?: 'default' | 'error';
};
