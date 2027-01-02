import type { IconName } from './icon-registry';
import type { IconSize } from './icon-sizes';

export type { IconName, IconSize };

export type IconConfig =
  | { type: 'emoji'; value: string; size?: IconSize }
  | { type: 'image'; value: string; alt?: string; size?: IconSize }
  | { type: 'svg'; name: IconName; alt?: string; size?: IconSize };

export type IconProps = {
  icon: IconConfig;
  size?: IconSize | number;
};
