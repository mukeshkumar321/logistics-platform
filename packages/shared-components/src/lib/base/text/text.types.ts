import type { ReactNode } from 'react';

export type TextProps = {
  children: ReactNode;
  variant?: 'body' | 'caption' | 'title' | 'display' | 'heading' | 'lead';
  muted?: boolean;
  error?: boolean;
  align?: 'left' | 'center' | 'right';
  /** Slightly transparent text that inherits its colour — for use on dark / brand backgrounds. */
  inverse?: boolean;
};
