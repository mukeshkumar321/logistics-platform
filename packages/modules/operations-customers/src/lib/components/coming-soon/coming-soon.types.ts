import type {
  IconConfig,
  IllustrationConfig,
} from '@product/shared-components';

export type ComingSoonConfiguration = {
  /** Shown when there is no illustration (or it is removed in configuration). */
  icon: IconConfig;
  /** Page illustration; replaces the icon. `null` in configuration removes it. */
  illustration?: IllustrationConfig | null;
};
