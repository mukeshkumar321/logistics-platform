import { Box } from '@mui/material';
import type { SurfaceProps } from './surface.types';

const borderSide = { bottom: 'borderBottom', right: 'borderRight', top: 'borderTop', left: 'borderLeft' } as const;

/** A panel: background tone, optional one-sided border and fixed width. Used for headers and sidebars. */
export function Surface({ children, as = 'div', tone = 'default', border, width, px, py }: SurfaceProps) {
  return (
    <Box
      component={as}
      sx={{
        bgcolor: tone === 'subtle' ? 'action.hover' : 'background.paper',
        flexShrink: 0,
        boxSizing: 'border-box',
        px,
        py,
        ...(width !== undefined && { width }),
        ...(border && { [borderSide[border]]: 1, borderColor: 'divider' }),
      }}
    >
      {children}
    </Box>
  );
}
