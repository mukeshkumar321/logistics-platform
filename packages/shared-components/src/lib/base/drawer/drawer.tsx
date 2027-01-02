import { Drawer as MuiDrawer } from '@mui/material';
import { useTokens } from '../../theme';
import type { DrawerProps } from './drawer.types';

export function Drawer({
  open,
  onClose,
  label,
  side = 'right',
  width,
  children,
}: DrawerProps) {
  const { layout } = useTokens();
  return (
    <MuiDrawer
      anchor={side}
      open={open}
      onClose={onClose}
      PaperProps={{
        role: 'dialog',
        'aria-modal': true,
        'aria-label': label,
        sx: {
          width: width ?? layout.drawerWidth,
          maxWidth: layout.drawerMaxWidth,
        },
      }}
    >
      {children}
    </MuiDrawer>
  );
}
