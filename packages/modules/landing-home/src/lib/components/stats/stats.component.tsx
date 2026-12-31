import { AutoGrid, Section, Stack, Text } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';

export function Stats() {
  const { items } = useConfiguration<{ items: { key: string; value: string }[] }>();
  const labels = useTranslations();
  return (
    <Section tone="tinted" compact>
      <AutoGrid minColumnWidth={200} gap={3}>
        {items.map((s) => (
          <Stack key={s.key} align="center" gap={0.5}>
            <Text variant="heading" align="center">{s.value}</Text>
            <Text muted align="center">{labels[s.key]}</Text>
          </Stack>
        ))}
      </AutoGrid>
    </Section>
  );
}
