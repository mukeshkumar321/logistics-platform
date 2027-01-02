import { Typography } from '@mui/material';
import { useTokens } from '../../theme';
import type { TextProps } from './text.types';

const variants = {
  body: 'body1',
  caption: 'caption',
  title: 'h6',
  display: 'h2',
  heading: 'h4',
  lead: 'subtitle1',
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
  const { opacity } = useTokens();
  const color = error ? 'error.main' : muted ? 'text.secondary' : undefined;
  const sx = {
    ...(inverse && { opacity: opacity.inverse, color: 'inherit' }),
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
