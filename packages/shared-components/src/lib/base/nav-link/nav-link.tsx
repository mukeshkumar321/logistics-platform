import type { MouseEvent } from 'react';
import { Icon } from '../icon';
import { useTokens } from '../../theme';
import type { NavLinkProps } from './nav-link.types';
import { NavLinkLabel, NavLinkRoot } from './nav-link.styles';

export function NavLink({
  label,
  icon,
  href,
  active,
  disabled,
  collapsed,
  collapseOnSmall,
  onNavigate,
}: NavLinkProps) {
  const { opacity } = useTokens();
  return (
    <NavLinkRoot
      component="a"
      href={disabled ? undefined : href}
      onClick={(event: MouseEvent<HTMLElement>) => {
        if (
          !onNavigate ||
          disabled ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        onNavigate();
      }}
      aria-disabled={disabled || undefined}
      aria-current={active ? 'page' : undefined}
      title={label}
      aria-label={label}
      active={active}
      isDisabled={disabled}
      collapsed={collapsed}
      collapseOnSmall={collapseOnSmall}
      opacityTokens={opacity}
    >
      {icon && <Icon icon={icon} size="md" />}
      <NavLinkLabel collapsed={collapsed} collapseOnSmall={collapseOnSmall}>
        {label}
      </NavLinkLabel>
    </NavLinkRoot>
  );
}
