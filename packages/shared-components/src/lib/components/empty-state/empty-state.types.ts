import type { ReactNode } from 'react';

export type EmptyStateProps = {
  title: string;
  description?: string;
  /** Emoji or small icon shown in a round badge above the title. */
  icon?: ReactNode;
  /** Small label under the description, e.g. "Coming soon". */
  badge?: string;
};
