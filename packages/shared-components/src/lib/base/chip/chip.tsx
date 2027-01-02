import { Chip as MuiChip } from '@mui/material';
import { useTokens } from '../../theme';
import type { ChipProps } from './chip.types';

export function Chip({ label, status }: ChipProps) {
  const { typography } = useTokens();
  return (
    <MuiChip
      size="small"
      label={label}
      // the status colours are theme variants (see the theme's MuiChip variants)
      {...(status && { variant: `status-${status}` as const })}
      sx={{ fontWeight: typography.weights.semibold }}
    />
  );
}
