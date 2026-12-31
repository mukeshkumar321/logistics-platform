import { AutoGrid, Card, IconBadge, Section, Stack, Text } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';

export function Features() {
  const { items } = useConfiguration<{ items: { key: string; icon: string }[] }>();
  const t = useTranslations();
  return (
    <Section id="features">
      <Stack gap={5}>
        <Stack align="center" gap={1}>
          <Text variant="heading" align="center">{t.title}</Text>
          <Text variant="lead" muted align="center">{t.subtitle}</Text>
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
