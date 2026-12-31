import { Chip } from '../../base';
import { statusPalette } from '../../theme';
import type { StatusBadgeProps } from './status-badge.types';

export function StatusBadge({ label, color = 'neutral' }: StatusBadgeProps) {
  const p = statusPalette[color] ?? statusPalette.neutral;
  return (
    <Chip label={label} textColor={p.color} backgroundColor={p.background} />
  );
}
