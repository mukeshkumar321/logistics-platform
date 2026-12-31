import { Card, Chip, IconBadge, Stack, Text } from '../../base';
import type { EmptyStateProps } from './empty-state.types';

/** Centred placeholder card: icon, title, description and an optional badge. Used for "coming soon" and empty lists. */
export function EmptyState({ title, description, icon, badge }: EmptyStateProps) {
  return (
    <Card>
      <Stack align="center" gap={2} py={6}>
        {icon !== undefined && <IconBadge>{icon}</IconBadge>}
        <Text variant="heading" align="center">{title}</Text>
        {description && <Text variant="lead" muted align="center">{description}</Text>}
        {badge && <Chip label={badge} />}
      </Stack>
    </Card>
  );
}
