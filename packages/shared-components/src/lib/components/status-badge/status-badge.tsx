import { Chip } from '../../base';
import { useTokens } from '../../theme';
import type { StatusBadgeProps } from './status-badge.types';

export function StatusBadge({ label, color = 'neutral' }: StatusBadgeProps) {
  const { statusColors } = useTokens();
  const p = statusColors[color] ?? statusColors.neutral;
  return (
    <Chip label={label} textColor={p.color} backgroundColor={p.background} />
  );
}
