import type { IconConfig } from '../icon';

export type NavLinkProps = {
  label: string;
  icon?: IconConfig;
  href: string;
  active?: boolean;
  disabled?: boolean;
  onNavigate?: () => void;
  collapsed?: boolean;
  collapseOnSmall?: boolean;
};
