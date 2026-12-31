import { Typography } from '@mui/material';
import type { TextProps } from './text.types';

const variants = { body: 'body1', caption: 'caption', title: 'h6' } as const;

export function Text({ children, variant = 'body', muted, error }: TextProps) {
  const color = error ? 'error.main' : muted ? 'text.secondary' : undefined;
  return (
    <Typography component="div" variant={variants[variant]} color={color}>
      {children}
    </Typography>
  );
}
