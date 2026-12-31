import { Chip as MuiChip } from '@mui/material';
import type { ChipProps } from './chip.types';

export function Chip({ label, textColor, backgroundColor }: ChipProps) {
  return (
    <MuiChip
      size="small"
      label={label}
      sx={{ color: textColor, backgroundColor, fontWeight: 600 }}
    />
  );
}
