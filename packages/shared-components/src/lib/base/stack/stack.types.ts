import type { ReactNode } from 'react';

export type StackProps = {
  children: ReactNode;
  direction?: 'row' | 'column';
  /** Theme spacing units (1 = 8px). */
  gap?: number;
  /** Theme spacing units, horizontal / vertical padding. */
  px?: number;
  py?: number;
  /** Draws a bottom border using the theme divider colour. */
  divider?: boolean;
  /** Semantic element to render. */
  as?: 'div' | 'nav' | 'main' | 'section';
};
