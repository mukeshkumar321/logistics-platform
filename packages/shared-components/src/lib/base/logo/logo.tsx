import { Box } from '@mui/material';
import { useTokens } from '../../theme';
import type { LogoProps } from './logo.types';

export function Logo({ src, alt, height }: LogoProps) {
  const { layout } = useTokens();
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{
        height: height ?? layout.logoHeight,
        width: 'auto',
        display: 'block',
      }}
    />
  );
}
