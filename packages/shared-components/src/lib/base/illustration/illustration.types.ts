import type { IllustrationName } from './illustrations';

export type { IllustrationName };

export type IllustrationConfig = {
  name: IllustrationName;
  /** Accessible description; decorative (hidden from screen readers) when omitted. */
  alt?: string;
};

export type IllustrationProps = { illustration: IllustrationConfig };
