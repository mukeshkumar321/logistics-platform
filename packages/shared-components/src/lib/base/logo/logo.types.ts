import type { IconName } from '../icon';

export type LogoProps = {
  /** An image (a tenant's own logo). Wins over `icon`. */
  src?: string;
  /** A named icon drawn white on a rounded square in the theme's primary colour. */
  icon?: IconName;
  /** Empty when the brand name is written next to the logo (decorative). */
  alt: string;
  /** CSS length; default from the theme (`layout.logoHeight`). */
  height?: string;
};
