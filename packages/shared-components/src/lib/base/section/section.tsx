import { Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { SectionProps } from './section.types';

export function Section({
  children,
  tone = 'default',
  id,
  width = 'wide',
  compact,
}: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={(theme) => ({
        scrollMarginTop: 72,
        py: compact ? { xs: 3, md: 4 } : { xs: 6, md: 10 },
        color: tone === 'brand' ? '#fff' : 'inherit',
        background:
          tone === 'brand'
            ? `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`
            : tone === 'tinted'
              ? alpha(theme.palette.primary.main, 0.06)
              : theme.palette.background.default,
      })}
    >
      <Box
        sx={{
          maxWidth: { narrow: 760, medium: 920, wide: 1120 }[width],
          mx: 'auto',
          px: { xs: 2, md: 3 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
