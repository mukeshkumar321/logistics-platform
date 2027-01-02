import {
  AutoGrid,
  Card,
  Icon,
  IconBadge,
  Section,
  Container,
  Text,
} from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { FeaturesConfiguration } from './features.types';

export function Features({ id }: ComponentProps) {
  const { configuration } = useConfiguration<FeaturesConfiguration>(id);
  const { items } = configuration;
  const t = useTranslations(id);
  return (
    <Section id="features">
      <Container gap={5}>
        <Container align="center" gap={1}>
          <Text variant="heading" align="center">
            {t.title}
          </Text>
          <Text variant="lead" muted align="center">
            {t.subtitle}
          </Text>
        </Container>
        <AutoGrid minColumn="lg" gap={3}>
          {items.map((f) => (
            <Card key={f.key} hover>
              <Container gap={2}>
                <IconBadge>
                  <Icon icon={f.icon} size="lg" />
                </IconBadge>
                <Text variant="title">{t[`${f.key}Title`]}</Text>
                <Text muted>{t[`${f.key}Body`]}</Text>
              </Container>
            </Card>
          ))}
        </AutoGrid>
      </Container>
    </Section>
  );
}
