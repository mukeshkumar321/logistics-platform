import { Box } from '@mui/material';
import type { StackProps } from './stack.types';

/** Flex layout primitive. Styling lives here so consumers never touch a CSS library. */
export function Stack({ children, direction = 'column', gap = 0, px, py, divider, as = 'div' }: StackProps) {
  return (
    <Box
      component={as}
      sx={{
        display: 'flex',
        flexDirection: direction,
        gap,
        px,
        py,
        ...(divider && { borderBottom: 1, borderColor: 'divider' }),
      }}
    >
      {children}
    </Box>
  );
}
