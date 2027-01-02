import type { ReactElement } from 'react';

/**
 * Shared canvas for the illustrations: 240 x 160, drawn with `currentColor`
 * (the theme's primary colour) in three strengths.
 */
export function Frame({
  children,
}: {
  children: ReactElement | ReactElement[];
}) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <ellipse
        cx="120"
        cy="146"
        rx="78"
        ry="7"
        fill="currentColor"
        stroke="none"
        opacity="0.08"
      />
      {children}
    </svg>
  );
}

/** Light tint for surfaces. */
export const Soft = {
  fill: 'currentColor',
  stroke: 'none',
  opacity: 0.1,
} as const;
/** Mid tint for text lines and small accents. */
export const Faint = {
  fill: 'currentColor',
  stroke: 'none',
  opacity: 0.3,
} as const;
/** Fill with the surface colour the drawing sits on (set by `Illustration` from the theme). */
export const Paper = {
  style: { fill: 'var(--illustration-paper)' },
} as const;
/** Small decorative plus sign. */
export const Sparkle = ({ x, y }: { x: number; y: number }) => (
  <path
    d={`M${x} ${y - 5} v10 M${x - 5} ${y} h10`}
    strokeWidth="2.5"
    opacity="0.5"
  />
);
