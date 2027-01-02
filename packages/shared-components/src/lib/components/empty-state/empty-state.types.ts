import type { ReactNode } from 'react';
import type { IconConfig, IllustrationConfig } from '../../base';

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: IconConfig;
  /** A page illustration; when set it replaces the icon (used on full pages). */
  illustration?: IllustrationConfig | null;
  badge?: string;
  /** `error` tints the icon with the error colour; default `no-data`. */
  type?: 'no-data' | 'error';
  /** e.g. a Button shown under the text. */
  action?: ReactNode;
};
