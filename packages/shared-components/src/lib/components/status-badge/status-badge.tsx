import { Chip } from '../../base';
import { statusPalette } from '../../theme';
import type { StatusBadgeProps } from './status-badge.types';

/** Coloured status pill. Colours come from the shared status palette. */
export function StatusBadge({ label, color = 'neutral' }: StatusBadgeProps) {
  const p = statusPalette[color] ?? statusPalette.neutral;
  return <Chip label={label} textColor={p.color} backgroundColor={p.background} />;
}
