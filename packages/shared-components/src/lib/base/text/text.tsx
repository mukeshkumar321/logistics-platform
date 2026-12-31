import { Typography } from '@mui/material';
import type { TextProps } from './text.types';

const variants = {
  body: 'body1',
  caption: 'caption',
  title: 'h6',
  display: 'h2',
  heading: 'h4',
  lead: 'h6',
} as const;

const variantSx = {
  display: {
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    fontSize: { xs: '2.2rem', md: '3.5rem' },
  },
  heading: {
    fontWeight: 700,
    letterSpacing: '-0.01em',
    fontSize: { xs: '1.6rem', md: '2.125rem' },
  },
  lead: { fontWeight: 400, lineHeight: 1.5 },
} as const;

export function Text({
  children,
  variant = 'body',
  muted,
  error,
  align,
  inverse,
  noWrap,
}: TextProps) {
  const color = error ? 'error.main' : muted ? 'text.secondary' : undefined;
  const sx = {
    ...(variant === 'display' || variant === 'heading' || variant === 'lead'
      ? variantSx[variant]
      : {}),
    ...(inverse && { opacity: 0.88, color: 'inherit' }),
  };
  return (
    <Typography
      component="div"
      variant={variants[variant]}
      color={color}
      textAlign={align}
      noWrap={noWrap}
      sx={sx}
    >
      {children}
    </Typography>
  );
}
