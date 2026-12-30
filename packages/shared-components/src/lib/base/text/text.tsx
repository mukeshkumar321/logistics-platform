import { Typography } from '@mui/material';
import type { TextProps } from './text.types';

const variants = { body: 'body1', caption: 'caption', title: 'h6' } as const;

export function Text({ children, variant = 'body', muted }: TextProps) {
  return (
    <Typography component="div" variant={variants[variant]} color={muted ? 'text.secondary' : undefined}>
      {children}
    </Typography>
  );
}
