import {
  Card,
  Chip,
  Icon,
  IconBadge,
  Illustration,
  resolveIllustration,
  Container,
  Text,
} from '../../base';
import type { EmptyStateProps } from './empty-state.types';

export function EmptyState({
  title,
  description,
  icon,
  illustration,
  badge,
  action,
  type = 'no-data',
}: EmptyStateProps) {
  // An unknown illustration name falls back to the icon.
  const page = resolveIllustration(illustration);
  return (
    <Card>
      <Container align="center" gap={2} py={6}>
        {page ? (
          <Illustration illustration={page} />
        ) : (
          icon && (
            <IconBadge tone={type === 'error' ? 'error' : 'default'}>
              <Icon icon={icon} size="lg" />
            </IconBadge>
          )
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
        {action}
      </Container>
    </Card>
  );
}
