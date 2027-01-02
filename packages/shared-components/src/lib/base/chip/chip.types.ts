import type { StatusColor } from '../../theme';

export type ChipProps = {
  label: string;
  /** One of the theme's status colours; omit for the default chip. */
  status?: StatusColor;
};
