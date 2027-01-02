import type { IconSizeName } from '../../theme/tokens';

/** Named icon size, used in configuration: `{ type: 'svg', name: 'truck', size: 'lg' }`. Pixel values live in the theme tokens. */
export type IconSize = IconSizeName;

/** A token, or an exceptional pixel value, to pixels. Unknown tokens (JSON config) fall back to `fallback`, then `md`. */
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
