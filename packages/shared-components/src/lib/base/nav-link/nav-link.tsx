import type { MouseEvent } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { NavLinkProps } from './nav-link.types';

/** One item of a side navigation. */
export function NavLink({ label, icon, href, active, disabled, collapseOnSmall, onNavigate }: NavLinkProps) {
  return (
    <ButtonBase
      component="a"
      href={disabled ? undefined : href}
      onClick={(e: MouseEvent<HTMLElement>) => {
        if (!onNavigate || disabled || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onNavigate();
      }}
      aria-disabled={disabled || undefined}
      aria-current={active ? 'page' : undefined}
      title={label}
      sx={(theme) => ({
        display: 'flex',
        justifyContent: collapseOnSmall ? { xs: 'center', md: 'flex-start' } : 'flex-start',
        alignItems: 'center',
        gap: 1.5,
        width: '100%',
        px: 2,
        py: 1.25,
        borderRadius: 1,
        fontSize: 14,
        fontWeight: active ? 700 : 500,
        color: active ? theme.palette.primary.main : theme.palette.text.primary,
        bgcolor: active ? alpha(theme.palette.primary.main, 0.12) : 'transparent',
        opacity: disabled ? 0.45 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
        '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.08) },
      })}
    >
      {icon !== undefined && <Box component="span" sx={{ fontSize: 18, lineHeight: 1 }}>{icon}</Box>}
      <Box component="span" sx={{ display: collapseOnSmall ? { xs: 'none', md: 'inline' } : 'inline' }}>{label}</Box>
    </ButtonBase>
  );
}
