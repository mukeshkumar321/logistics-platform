import type { IconSizeName } from '../../theme/tokens';

export type IconSize = IconSizeName;

export const resolveIconSize = (
  size: IconSize | number | undefined,
  fallback: IconSize | number | undefined,
  sizes: Record<IconSize, number>,
): number => {
  const pick = (s: IconSize | number | undefined) =>
    typeof s === 'number'
      ? s
      : s && Object.prototype.hasOwnProperty.call(sizes, s)
        ? sizes[s]
        : undefined;
  return pick(size) ?? pick(fallback) ?? sizes.md;
};
