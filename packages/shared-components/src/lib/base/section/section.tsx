import { Box } from '@mui/material';
import { portalClasses, useTokens } from '../../theme';
import type { SectionProps } from './section.types';

const toneClass = {
  default: undefined,
  tinted: portalClasses.sectionTinted,
  brand: portalClasses.sectionBrand,
} as const;

export function Section({
  children,
  tone = 'default',
  id,
  width = 'wide',
  compact,
}: SectionProps) {
  const { layout } = useTokens();
  return (
    <Box
      component="section"
      id={id}
      className={toneClass[tone]}
      sx={{
        scrollMarginTop: layout.headerHeight,
        py: compact ? { xs: 3, md: 4 } : { xs: 6, md: 10 },
      }}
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
