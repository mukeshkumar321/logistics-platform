import type { ReactNode } from 'react';

export type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'text' | 'inverse' | 'outlineInverse';
  size?: 'medium' | 'large';
  disabled?: boolean;
  href?: string;
};
