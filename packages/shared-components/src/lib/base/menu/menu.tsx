import { useId, useState, type MouseEvent } from 'react';
import {
  ButtonBase,
  Divider,
  ListItemIcon,
  Menu as MuiMenu,
  MenuItem,
} from '@mui/material';
import { Icon } from '../icon';
import { useTokens } from '../../theme';
import type { MenuProps } from './menu.types';

const origins = {
  'bottom-end': {
    anchor: { vertical: 'bottom', horizontal: 'right' },
    transform: { vertical: 'top', horizontal: 'right' },
  },
  'top-start': {
    anchor: { vertical: 'top', horizontal: 'left' },
    transform: { vertical: 'bottom', horizontal: 'left' },
  },
} as const;

const link = (href?: string) =>
  href ? ({ component: 'a', href } as const) : {};

export function Menu({
  trigger,
  label,
  items,
  placement = 'bottom-end',
  fullWidth,
}: MenuProps) {
  const { typography, layout } = useTokens();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const id = useId();
  const close = () => setAnchor(null);
  const open = (event: MouseEvent<HTMLElement>) =>
    setAnchor(event.currentTarget);
  const regular = items.filter((item) => !item.emphasis);
  const emphasised = items.filter((item) => item.emphasis);
  const select = (onSelect?: () => void) => () => {
    close();
    onSelect?.();
  };

  return (
    <>
      <ButtonBase
        aria-label={label}
        aria-haspopup="menu"
        aria-controls={anchor ? id : undefined}
        aria-expanded={!!anchor}
        onClick={open}
        sx={{
          borderRadius: 1,
          px: 1,
          py: 0.5,
          minWidth: layout.touchTarget,
          minHeight: layout.touchTarget,
          justifyContent: 'center',
          ...(fullWidth && { width: '100%', justifyContent: 'flex-start' }),
        }}
      >
        {trigger}
      </ButtonBase>
      <MuiMenu
        id={id}
        anchorEl={anchor}
        open={!!anchor}
        onClose={close}
        anchorOrigin={origins[placement].anchor}
        transformOrigin={origins[placement].transform}
      >
        {regular.map((item) => (
          <MenuItem
            key={item.key}
            disabled={item.disabled}
            onClick={select(item.onSelect)}
            {...link(item.href)}
          >
            {item.icon && (
              <ListItemIcon>
                <Icon icon={item.icon} />
              </ListItemIcon>
            )}
            {item.label}
          </MenuItem>
        ))}
        {emphasised.length > 0 && <Divider component="li" />}
        {emphasised.map((item) => (
          <MenuItem
            key={item.key}
            disabled={item.disabled}
            onClick={select(item.onSelect)}
            {...link(item.href)}
            sx={{
              mx: 1.5,
              mt: 1,
              mb: 0.5,
              border: 1,
              borderColor: 'primary.main',
              borderRadius: 1,
              color: 'primary.main',
              fontWeight: typography.weights.semibold,
              justifyContent: 'center',
            }}
          >
            {item.label}
          </MenuItem>
        ))}
      </MuiMenu>
    </>
  );
}
