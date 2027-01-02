import { Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTokens } from '../../theme';
import type { SectionProps } from './section.types';

export function Section({
  children,
  tone = 'default',
  id,
  width = 'wide',
  compact,
}: SectionProps) {
  const { layout, opacity } = useTokens();
  return (
    <Box
      component="section"
      id={id}
      sx={(theme) => ({
        scrollMarginTop: layout.headerHeight,
        py: compact ? { xs: 3, md: 4 } : { xs: 6, md: 10 },
        color: tone === 'brand' ? theme.palette.common.white : 'inherit',
        background:
          tone === 'brand'
            ? `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`
            : tone === 'tinted'
              ? alpha(theme.palette.primary.main, opacity.tint)
              : theme.palette.background.default,
      })}
    >
      <Box
        sx={{
          maxWidth: layout.contentWidth[width],
          mx: 'auto',
          px: { xs: 2, md: 3 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
