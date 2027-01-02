import type { IconConfig } from '@product/shared-components';
import type { ActionConfig } from './actions';

/** What a data-driven component shows for one state: an icon and an optional button (label from its translations). */
export type EmptyStateConfig = { icon?: IconConfig; action?: ActionConfig };

/** `emptyState` block of a data-driven component's configuration. */
export type DataStatesConfig = {
  noData?: EmptyStateConfig;
  error?: EmptyStateConfig;
};
