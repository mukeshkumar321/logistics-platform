import { Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTokens } from '../../theme';
import type { IconBadgeProps } from './icon-badge.types';

export function IconBadge({
  children,
  size = 'medium',
  tone = 'default',
}: IconBadgeProps) {
  const { layout, opacity } = useTokens();
  const box = layout.avatar[size];
  return (
    <Box
      sx={(theme) => ({
        width: box,
        height: box,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `calc(${box} / 2)`,
        fontWeight: theme.typography.fontWeightBold,
        color: theme.palette[tone === 'error' ? 'error' : 'primary'].main,
        bgcolor: alpha(
          theme.palette[tone === 'error' ? 'error' : 'primary'].main,
          opacity.selected,
        ),
      })}
    >
      {children}
    </Box>
  );
}
