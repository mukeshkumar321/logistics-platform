import type {
  IconConfig,
  IllustrationConfig,
} from '@product/shared-components';
import type { ActionConfig } from '@product/portal-sdk';

export type EmptyPageConfiguration = {
  /** Shown when there is no illustration (or it is removed in configuration). */
  icon: IconConfig;
  /** Page illustration; replaces the icon. */
  /** `null` in configuration removes it, so the icon shows. */
  illustration?: IllustrationConfig | null;
  /** Optional button under the text; its label is the `action` translation. */
  action?: ActionConfig;
};
