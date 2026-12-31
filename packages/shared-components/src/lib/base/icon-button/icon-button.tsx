import { Badge, IconButton as MuiIconButton } from '@mui/material';
import { Icon } from '../icon';
import type { IconButtonProps } from './icon-button.types';

export function IconButton({ icon, label, onClick, badge }: IconButtonProps) {
  return (
    <MuiIconButton
      aria-label={label}
      title={label}
      onClick={onClick}
      size="medium"
    >
      <Badge color="error" badgeContent={badge} invisible={!badge}>
        <Icon icon={icon} />
      </Badge>
    </MuiIconButton>
  );
}
