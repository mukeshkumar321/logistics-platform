import type { ReactNode } from 'react';

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: 'left' | 'right';
  /** CSS length; default from the theme (`layout.drawerWidth`). */
  width?: string;
  children: ReactNode;
};
