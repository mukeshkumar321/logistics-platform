import { Chip } from '../../base';
import { useTokens } from '../../theme';
import type { StatusBadgeProps } from './status-badge.types';

export function StatusBadge({ label, color = 'neutral' }: StatusBadgeProps) {
  const { statusColors } = useTokens();
  return <Chip label={label} status={color in statusColors ? color : 'neutral'} />;
}
