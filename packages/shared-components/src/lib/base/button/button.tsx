import { Button as MuiButton } from '@mui/material';
import type { ButtonProps } from './button.types';

const variants = {
  primary: 'contained',
  secondary: 'outlined',
  text: 'text',
  inverse: 'contained',
  outlineInverse: 'outlined',
} as const;

const variantSx = {
  inverse: {
    bgcolor: '#fff',
    color: 'primary.main',
    '&:hover': { bgcolor: 'grey.100' },
  },
  outlineInverse: {
    color: '#fff',
    borderColor: 'rgba(255,255,255,0.7)',
    '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.12)' },
  },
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
      variant={variants[variant]}
      size={size}
      onClick={onClick}
      disabled={disabled}
      href={href}
      sx={{
        textTransform: 'none',
        fontWeight: 600,
        ...(variant === 'inverse' || variant === 'outlineInverse'
          ? variantSx[variant]
          : {}),
      }}
    >
      {children}
    </MuiButton>
  );
}
