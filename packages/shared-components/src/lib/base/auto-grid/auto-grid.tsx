import { Box } from '@mui/material';
import { useTokens } from '../../theme';
import type { AutoGridProps } from './auto-grid.types';

export function AutoGrid({
  children,
  minColumn = 'md',
  gap = 2,
}: AutoGridProps) {
  const { layout } = useTokens();
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${layout.gridColumn[minColumn]}), 1fr))`,
        gap,
      }}
    >
      {children}
    </Box>
  );
}
