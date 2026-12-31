import { Box } from '@mui/material';
import type { LogoProps } from './logo.types';

export function Logo({ src, alt, height = 32 }: LogoProps) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{ height, width: 'auto', display: 'block' }}
    />
  );
}
