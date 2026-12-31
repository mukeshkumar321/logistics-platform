import type { ReactNode } from 'react';

export type AutoGridProps = {
  children: ReactNode;
  minColumnWidth?: number;
  gap?: number;
};
