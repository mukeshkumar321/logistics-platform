import type { IconConfig } from '@product/shared-components';
import type { ActionConfig } from '@product/portal-sdk';

export type EmptyPageConfiguration = {
  icon: IconConfig;
  /** Optional button under the text; its label is the `action` translation. */
  action?: ActionConfig;
};
