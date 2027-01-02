import { Box } from '@mui/material';
import { useTokens } from '../../theme';
import type { SurfaceProps } from './surface.types';

const borderSide = {
  bottom: 'borderBottom',
  right: 'borderRight',
  top: 'borderTop',
  left: 'borderLeft',
} as const;

export function Surface({
  children,
  as = 'div',
  tone = 'default',
  border,
  width,
  px,
  py,
  hiddenFrom,
  visibleFrom,
}: SurfaceProps) {
  const { motion } = useTokens();
  return (
    <Box
      component={as}
      sx={{
        bgcolor: tone === 'subtle' ? 'action.hover' : 'background.paper',
        position: 'relative',
        display: hiddenFrom
          ? { xs: 'flex', md: 'none' }
          : visibleFrom
            ? { xs: 'none', md: 'flex' }
            : 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        transition: `width ${motion.duration} ${motion.easing}`,
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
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
