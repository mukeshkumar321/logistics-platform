import { AutoGrid, Section, Stack, Text } from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { StatsConfiguration } from './stats.types';

export function Stats({ id }: ComponentProps) {
  const { configuration } = useConfiguration<StatsConfiguration>(id);
  const { items } = configuration;
  const labels = useTranslations(id);
  return (
    <Section tone="tinted" compact>
      <AutoGrid minColumnWidth={200} gap={3}>
        {items.map((s) => (
          <Stack key={s.key} align="center" gap={0.5}>
            <Text variant="heading" align="center">
              {s.value}
            </Text>
            <Text muted align="center">
              {labels[s.key]}
            </Text>
          </Stack>
        ))}
      </AutoGrid>
    </Section>
  );
}
