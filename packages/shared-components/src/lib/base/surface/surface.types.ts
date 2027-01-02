import type { ReactNode } from 'react';

export type SurfaceProps = {
  children: ReactNode;
  as?: 'div' | 'header' | 'aside' | 'nav' | 'footer' | 'section';
  tone?: 'default' | 'subtle';
  border?: 'bottom' | 'right' | 'top' | 'left';
  width?: string | { xs: string; md: string };
  px?: number;
  py?: number;
  hiddenFrom?: 'md';
  visibleFrom?: 'md';
};
