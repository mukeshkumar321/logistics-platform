import { Drawer as MuiDrawer } from '@mui/material';
import type { DrawerProps } from './drawer.types';

export function Drawer({
  open,
  onClose,
  label,
  side = 'right',
  width = 300,
  children,
}: DrawerProps) {
  return (
    <MuiDrawer
      anchor={side}
      open={open}
      onClose={onClose}
      PaperProps={{
        role: 'dialog',
        'aria-modal': true,
        'aria-label': label,
        sx: { width, maxWidth: '85vw' },
      }}
    >
      {children}
    </MuiDrawer>
  );
}
