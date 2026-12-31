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
  as?: 'div' | 'nav' | 'main' | 'section' | 'header' | 'footer';
  /** Cross-axis alignment. */
  align?: 'start' | 'center' | 'end' | 'stretch';
  /** Main-axis distribution. */
  justify?: 'start' | 'center' | 'end' | 'between';
  /** Allow children to wrap onto new lines. */
  wrap?: boolean;
  /** Fill the remaining space of a flex parent. */
  grow?: boolean;
  /** At least the full viewport height. */
  fullHeight?: boolean;
};
