import type { ReactNode } from 'react';

export type SectionProps = {
  children: ReactNode;
  tone?: 'default' | 'tinted' | 'brand';
  id?: string;
  width?: 'narrow' | 'medium' | 'wide';
  compact?: boolean;
};
