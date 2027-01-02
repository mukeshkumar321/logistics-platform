import { Chip as MuiChip } from '@mui/material';
import { useTokens } from '../../theme';
import type { ChipProps } from './chip.types';

export function Chip({ label, textColor, backgroundColor }: ChipProps) {
  const { typography } = useTokens();
  return (
    <MuiChip
      size="small"
      label={label}
      sx={{
        color: textColor,
        backgroundColor,
        fontWeight: typography.weights.semibold,
      }}
    />
  );
}
