import { Badge, IconButton as MuiIconButton } from '@mui/material';
import { Icon } from '../icon';
import type { IconButtonProps } from './icon-button.types';

export function IconButton({
  icon,
  label,
  onClick,
  badge,
  variant = 'plain',
}: IconButtonProps) {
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
              top: 20,
              right: -14,
              zIndex: 'appBar',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              boxShadow: 1,
              '&:hover': { bgcolor: 'primary.dark' },
            }
          : undefined
      }
    >
      <Badge color="error" badgeContent={badge} invisible={!badge}>
        <Icon icon={icon} />
      </Badge>
    </MuiIconButton>
  );
}
