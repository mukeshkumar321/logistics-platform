import type { ReactNode } from 'react';

export type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  /** `inverse` / `outlineInverse` are for dark or brand-coloured backgrounds. */
  variant?: 'primary' | 'secondary' | 'text' | 'inverse' | 'outlineInverse';
  size?: 'medium' | 'large';
  disabled?: boolean;
  /** Renders the button as a link. */
  href?: string;
};
