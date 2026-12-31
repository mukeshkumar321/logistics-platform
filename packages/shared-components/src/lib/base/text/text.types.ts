import type { ReactNode } from 'react';

export type TextProps = {
  children: ReactNode;
  variant?: 'body' | 'caption' | 'title' | 'display' | 'heading' | 'lead';
  muted?: boolean;
  error?: boolean;
  align?: 'left' | 'center' | 'right';
  inverse?: boolean;
  noWrap?: boolean;
};
