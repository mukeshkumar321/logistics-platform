import { Card, Chip, Icon, IconBadge, Container, Text } from '../../base';
import type { EmptyStateProps } from './empty-state.types';

export function EmptyState({
  title,
  description,
  icon,
  badge,
}: EmptyStateProps) {
  return (
    <Card>
      <Container align="center" gap={2} py={6}>
        {icon && (
          <IconBadge>
            <Icon icon={icon} size={24} />
          </IconBadge>
        )}
        <Text variant="heading" align="center">
          {title}
        </Text>
        {description && (
          <Text variant="lead" muted align="center">
            {description}
          </Text>
        )}
        {badge && <Chip label={badge} />}
      </Container>
    </Card>
  );
}
