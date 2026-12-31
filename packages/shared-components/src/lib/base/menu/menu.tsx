import { useId, useState, type MouseEvent } from 'react';
import {
  ButtonBase,
  ListItemIcon,
  Menu as MuiMenu,
  MenuItem,
} from '@mui/material';
import { Icon } from '../icon';
import type { MenuProps } from './menu.types';

export function Menu({ trigger, label, items }: MenuProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const id = useId();
  const close = () => setAnchor(null);
  const open = (event: MouseEvent<HTMLElement>) =>
    setAnchor(event.currentTarget);

  return (
    <>
      <ButtonBase
        aria-label={label}
        aria-haspopup="menu"
        aria-controls={anchor ? id : undefined}
        aria-expanded={!!anchor}
        onClick={open}
        sx={{ borderRadius: 1, px: 1, py: 0.5 }}
      >
        {trigger}
      </ButtonBase>
      <MuiMenu
        id={id}
        anchorEl={anchor}
        open={!!anchor}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {items.map((item) => (
          <MenuItem
            key={item.key}
            disabled={item.disabled}
            onClick={() => {
              close();
              item.onSelect();
            }}
          >
            {item.icon && (
              <ListItemIcon>
                <Icon icon={item.icon} />
              </ListItemIcon>
            )}
            {item.label}
          </MenuItem>
        ))}
      </MuiMenu>
    </>
  );
}
