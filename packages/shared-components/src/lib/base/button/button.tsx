import { Button as MuiButton } from '@mui/material';
import type { ButtonProps } from './button.types';

const variants = { primary: 'contained', secondary: 'outlined', text: 'text' } as const;

export function Button({ children, onClick, variant = 'primary', disabled }: ButtonProps) {
  return (
    <MuiButton variant={variants[variant]} onClick={onClick} disabled={disabled}>
      {children}
    </MuiButton>
  );
}
