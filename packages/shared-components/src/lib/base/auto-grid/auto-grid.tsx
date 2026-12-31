import { Box } from '@mui/material';
import type { AutoGridProps } from './auto-grid.types';

export function AutoGrid({
  children,
  minColumnWidth = 180,
  gap = 2,
}: AutoGridProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(${minColumnWidth}px, 1fr))`,
        gap,
      }}
    >
      {children}
    </Box>
  );
}
