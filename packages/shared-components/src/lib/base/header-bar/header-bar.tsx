import { Box } from '@mui/material';
import { useTokens } from '../../theme';
import type { HeaderBarProps } from './header-bar.types';

/**
 * A page header that stays at the top of the viewport. Its minimum height is the
 * `layout.headerHeight` token (the same value anchors use as scroll margin, see
 * `Section`), so in-page links land just below it. Content is centred in the
 * wide content column.
 */
export function HeaderBar({ children }: HeaderBarProps) {
  const { layout } = useTokens();
  return (
    <Box
      component="header"
      sx={(theme) => ({
        position: 'sticky',
        top: 0,
        zIndex: theme.zIndex.appBar,
        display: 'flex',
        alignItems: 'center',
        minHeight: layout.headerHeight,
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
      })}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: layout.contentWidth.wide,
          mx: 'auto',
          px: { xs: 2, md: 3 },
          py: 1,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
