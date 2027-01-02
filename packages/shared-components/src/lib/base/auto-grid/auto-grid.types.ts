import type { ReactNode } from 'react';

export type AutoGridProps = {
  children: ReactNode;
  /** Column width token (`layout.gridColumn` in the theme); default `md`. */
  minColumn?: 'sm' | 'md' | 'lg';
  gap?: number;
};
