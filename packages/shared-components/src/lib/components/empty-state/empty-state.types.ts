import type { ReactNode } from 'react';
import type { IconConfig } from '../../base';

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: IconConfig;
  badge?: string;
  /** `error` tints the icon with the error colour; default `no-data`. */
  type?: 'no-data' | 'error';
  /** e.g. a Button shown under the text. */
  action?: ReactNode;
};
