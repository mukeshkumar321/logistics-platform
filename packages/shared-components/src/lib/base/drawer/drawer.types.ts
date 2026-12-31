import type { ReactNode } from 'react';

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: 'left' | 'right';
  width?: number;
  children: ReactNode;
};
