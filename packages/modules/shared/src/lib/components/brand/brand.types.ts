import type { IconName } from '@product/shared-components';

export type BrandConfiguration = {
  /** A tenant's own logo image; wins over `logoIcon`. */
  logoSrc?: string;
  /** Icon drawn as the mark in the theme's primary colour. */
  logoIcon?: IconName;
};
