import { Box } from '@mui/material';
import type { IconProps } from './icon.types';

export function Icon({ icon, size = 20 }: IconProps) {
  if (icon.type === 'image') {
    return (
      <Box
        component="img"
        src={icon.value}
        alt={icon.alt ?? ''}
        sx={{ width: size, height: size, display: 'block' }}
      />
    );
  }
  return (
    <Box
      component="span"
      aria-hidden
      sx={{ fontSize: size, lineHeight: 1, display: 'inline-flex' }}
    >
      {icon.value}
    </Box>
  );
}
