import { Box } from '@mui/material';
import type { StackProps } from './stack.types';

const alignMap = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' } as const;
const justifyMap = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' } as const;

/** Flex layout primitive. Styling lives here so consumers never touch a CSS library. */
export function Stack({
  children,
  direction = 'column',
  gap = 0,
  px,
  py,
  divider,
  as = 'div',
  align,
  justify,
  wrap,
  grow,
  fullHeight,
}: StackProps) {
  return (
    <Box
      component={as}
      sx={{
        display: 'flex',
        flexDirection: direction,
        gap,
        px,
        py,
        ...(align && { alignItems: alignMap[align] }),
        ...(justify && { justifyContent: justifyMap[justify] }),
        ...(wrap && { flexWrap: 'wrap' }),
        ...(grow && { flex: 1, minWidth: 0 }),
        ...(fullHeight && { minHeight: '100vh' }),
        ...(divider && { borderBottom: 1, borderColor: 'divider' }),
      }}
    >
      {children}
    </Box>
  );
}
