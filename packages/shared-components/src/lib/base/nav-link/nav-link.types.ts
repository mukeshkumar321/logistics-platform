import type { ReactNode } from 'react';

export type NavLinkProps = {
  label: string;
  /** Emoji or small icon shown before the label. */
  icon?: ReactNode;
  href: string;
  /** Highlights the item as the current page. */
  active?: boolean;
  /** Greyed out and not clickable (e.g. a module that is not built yet). */
  disabled?: boolean;
  /** Called on a plain left click instead of a full page load (the `href` still works for new-tab and middle clicks). */
  onNavigate?: () => void;
  /** On small screens show only the icon. */
  collapseOnSmall?: boolean;
};
