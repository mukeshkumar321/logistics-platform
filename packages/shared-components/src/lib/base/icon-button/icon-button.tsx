import { Badge, IconButton as MuiIconButton } from '@mui/material';
import { Icon } from '../icon';
import { useTokens } from '../../theme';
import type { IconButtonProps } from './icon-button.types';

export function IconButton({
  icon,
  label,
  onClick,
  badge,
  variant = 'plain',
}: IconButtonProps) {
  const { layout } = useTokens();
  return (
    <MuiIconButton
      aria-label={label}
      title={label}
      onClick={onClick}
      size={variant === 'floating' ? 'small' : 'medium'}
      sx={
        variant === 'floating'
          ? {
              position: 'absolute',
              top: layout.floatingToggle.top,
              right: layout.floatingToggle.right,
              zIndex: 'appBar',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              boxShadow: 1,
              '&:hover': { bgcolor: 'primary.dark' },
            }
          : { minWidth: layout.touchTarget, minHeight: layout.touchTarget }
      }
    >
      <Badge color="error" badgeContent={badge} invisible={!badge}>
        <Icon icon={icon} />
      </Badge>
    </MuiIconButton>
  );
}
