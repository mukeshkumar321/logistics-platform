import type { ReactNode } from 'react';

export type SectionProps = {
  children: ReactNode;
  /** `brand` is a primary-colour gradient with light text. */
  tone?: 'default' | 'tinted' | 'brand';
  /** Anchor id, e.g. `features` for `#features` links. */
  id?: string;
  /** Content width limit. */
  width?: 'narrow' | 'medium' | 'wide';
  /** Vertical padding. */
  compact?: boolean;
};
