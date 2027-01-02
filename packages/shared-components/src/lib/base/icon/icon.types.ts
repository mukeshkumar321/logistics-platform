import type { IconName } from './icon-registry';
import type { IconSize } from './icon-sizes';

export type { IconName, IconSize };

/** `size` is optional: a token chosen in configuration wins over the component's default. */
export type IconConfig =
  | { type: 'emoji'; value: string; size?: IconSize }
  | { type: 'image'; value: string; alt?: string; size?: IconSize }
  | { type: 'svg'; name: IconName; alt?: string; size?: IconSize };

export type IconProps = {
  icon: IconConfig;
  /**
   * The calling component's default: a size token or (exceptionally) pixels.
   * Used when the icon's own configuration has no `size`. Default `md`.
   */
  size?: IconSize | number;
};
