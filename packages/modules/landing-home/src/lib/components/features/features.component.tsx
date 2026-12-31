import {
  AutoGrid,
  Card,
  IconBadge,
  Section,
  Stack,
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
      <Stack gap={5}>
        <Stack align="center" gap={1}>
          <Text variant="heading" align="center">
            {t.title}
          </Text>
          <Text variant="lead" muted align="center">
            {t.subtitle}
          </Text>
        </Stack>
        <AutoGrid minColumnWidth={300} gap={3}>
          {items.map((f) => (
            <Card key={f.key}>
              <Stack gap={2}>
                <IconBadge>{f.icon}</IconBadge>
                <Text variant="title">{t[`${f.key}Title`]}</Text>
                <Text muted>{t[`${f.key}Body`]}</Text>
              </Stack>
            </Card>
          ))}
        </AutoGrid>
      </Stack>
    </Section>
  );
}
