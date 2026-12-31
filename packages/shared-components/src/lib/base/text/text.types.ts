import type { ReactNode } from 'react';

export type TextProps = {
  children: ReactNode;
  variant?: 'body' | 'caption' | 'title';
  muted?: boolean;
  error?: boolean;
};
