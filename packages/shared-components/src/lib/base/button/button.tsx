import { Button as MuiButton } from '@mui/material';
import type { ButtonProps } from './button.types';

// Colours come from the theme: "inverse" is the palette slot for things that sit
// on a brand-coloured surface (see `palette.inverse` in the theme provider).
const variants = {
  primary: { variant: 'contained' },
  secondary: { variant: 'outlined' },
  text: { variant: 'text' },
  inverse: { variant: 'contained', color: 'inverse' },
  outlineInverse: { variant: 'outlined', color: 'inverse' },
} as const;

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled,
  href,
}: ButtonProps) {
  return (
    <MuiButton
      {...variants[variant]}
      size={size}
      onClick={onClick}
      disabled={disabled}
      href={href}
    >
      {children}
    </MuiButton>
  );
}
