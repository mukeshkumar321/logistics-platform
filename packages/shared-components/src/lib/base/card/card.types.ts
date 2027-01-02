import type { ReactNode } from 'react';

export type CardProps = {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  /** A subtle lift, shadow and border highlight on hover, for decorative cards (e.g. marketing features). Leave off for cards that are not interactive. */
  hover?: boolean;
};
