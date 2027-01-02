import { Button as MuiButton } from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';
import { useTokens } from '../../theme';
import type { ButtonProps } from './button.types';

const variants = {
  primary: 'contained',
  secondary: 'outlined',
  text: 'text',
  inverse: 'contained',
  outlineInverse: 'outlined',
} as const;

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled,
  href,
}: ButtonProps) {
  const { opacity } = useTokens();
  const inverseSx = (theme: Theme) =>
    variant === 'inverse'
      ? {
          bgcolor: theme.palette.common.white,
          color: 'primary.main',
          '&:hover': { bgcolor: 'grey.100' },
        }
      : variant === 'outlineInverse'
        ? {
            color: theme.palette.common.white,
            borderColor: alpha(
              theme.palette.common.white,
              opacity.inverseBorder,
            ),
            '&:hover': {
              borderColor: theme.palette.common.white,
              bgcolor: alpha(theme.palette.common.white, opacity.selected),
            },
          }
        : {};
  return (
    <MuiButton
      variant={variants[variant]}
      size={size}
      onClick={onClick}
      disabled={disabled}
      href={href}
      sx={inverseSx}
    >
      {children}
    </MuiButton>
  );
}
