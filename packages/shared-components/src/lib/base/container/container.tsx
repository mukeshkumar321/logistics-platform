import { Box } from '@mui/material';
import type { ContainerProps } from './container.types';

const alignMap = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
} as const;
const justifyMap = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
} as const;

export function Container({
  children,
  direction = 'column',
  gap = 0,
  px,
  py,
  pt,
  pb,
  divider,
  as = 'div',
  align,
  justify,
  wrap,
  grow,
  fullHeight,
  hiddenFrom,
  visibleFrom,
  stackBelow,
  label,
}: ContainerProps) {
  return (
    <Box
      component={as}
      aria-label={label}
      sx={{
        display: hiddenFrom
          ? { xs: 'flex', md: 'none' }
          : visibleFrom
            ? { xs: 'none', md: 'flex' }
            : 'flex',
        flexDirection: stackBelow ? { xs: 'column', md: direction } : direction,
        gap,
        px,
        py,
        pt,
        pb,
        // Stacked children fill the width (a full-width button under a field);
        // side by side they keep the requested alignment.
        ...(align && {
          alignItems: stackBelow
            ? { xs: 'stretch', md: alignMap[align] }
            : alignMap[align],
        }),
        ...(justify && { justifyContent: justifyMap[justify] }),
        ...(wrap && { flexWrap: 'wrap' }),
        ...(grow && { flex: 1, minWidth: 0 }),
        ...(fullHeight && { minHeight: '100vh' }),
        ...(divider && {
          [divider === 'top' ? 'borderTop' : 'borderBottom']: 1,
          borderColor: 'divider',
        }),
      }}
    >
      {children}
    </Box>
  );
}
