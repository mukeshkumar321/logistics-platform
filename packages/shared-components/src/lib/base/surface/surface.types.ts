import type { ReactNode } from 'react';

export type SurfaceProps = {
  children: ReactNode;
  /** Semantic element. */
  as?: 'div' | 'header' | 'aside' | 'nav' | 'footer' | 'section';
  /** `subtle` is a tinted panel, `default` the page background colour. */
  tone?: 'default' | 'subtle';
  /** Draws a single border on one side using the theme divider colour. */
  border?: 'bottom' | 'right' | 'top' | 'left';
  /** Fixed width in px; use the object form for a narrower width on small screens. */
  width?: number | { xs: number; md: number };
  /** Theme spacing units. */
  px?: number;
  py?: number;
};
