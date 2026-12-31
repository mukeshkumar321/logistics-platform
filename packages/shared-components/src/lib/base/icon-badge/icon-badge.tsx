import { Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { IconBadgeProps } from './icon-badge.types';

/** Round tinted badge for an icon, emoji or step number. */
export function IconBadge({ children, size = 'medium' }: IconBadgeProps) {
  return (
    <Box
      sx={(theme) => ({
        width: size === 'small' ? 32 : 48,
        height: size === 'small' ? 32 : 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size === 'small' ? 14 : 24,
        fontWeight: 700,
        color: theme.palette.primary.main,
        bgcolor: alpha(theme.palette.primary.main, 0.12),
      })}
    >
      {children}
    </Box>
  );
}
