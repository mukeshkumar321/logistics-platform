import type { ReactNode } from 'react';

export type ContainerProps = {
  children: ReactNode;
  direction?: 'row' | 'column';
  gap?: number;
  px?: number;
  py?: number;
  pt?: number;
  pb?: number;
  divider?: boolean | 'top' | 'bottom';
  as?: 'div' | 'nav' | 'main' | 'section' | 'header' | 'footer';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
  grow?: boolean;
  fullHeight?: boolean;
  hiddenFrom?: 'md';
  visibleFrom?: 'md';
  stackBelow?: 'md';
  /** Accessible name (useful for `as="nav"`). */
  label?: string;
};
