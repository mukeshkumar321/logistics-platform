import { Box } from '@mui/material';
import { portalClasses, useTokens } from '../../theme';
import type { IconBadgeProps } from './icon-badge.types';

export function IconBadge({
  children,
  size = 'medium',
  tone = 'default',
}: IconBadgeProps) {
  const { layout } = useTokens();
  const box = layout.avatar[size];
  const className =
    tone === 'error'
      ? `${portalClasses.iconBadge} ${portalClasses.iconBadgeError}`
      : portalClasses.iconBadge;
  return (
    <Box
      className={className}
      sx={(theme) => ({
        width: box,
        height: box,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `calc(${box} / 2)`,
        fontWeight: theme.typography.fontWeightBold,
      })}
    >
      {children}
    </Box>
  );
}
