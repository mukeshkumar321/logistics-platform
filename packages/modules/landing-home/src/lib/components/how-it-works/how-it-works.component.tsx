import { AutoGrid, IconBadge, Section, Stack, Text } from '@product/shared-components';
import bundledTranslations from './how-it-works.translations.json';
import { useConfiguration, useTranslations } from '@product/portal-sdk';
import { HOW_IT_WORKS_CONFIGURATION } from './how-it-works.configuration';


export function HowItWorks() {
  const { steps } = useConfiguration(HOW_IT_WORKS_CONFIGURATION.id, HOW_IT_WORKS_CONFIGURATION.value as { steps: string[] });
  const t = useTranslations('LandingHome.HowItWorks.Component', bundledTranslations);
  return (
    <Section tone="tinted" id="how">
      <Stack gap={5}>
        <Stack align="center" gap={1}>
          <Text variant="heading" align="center">{t.title}</Text>
          <Text variant="lead" muted align="center">{t.subtitle}</Text>
        </Stack>
        <AutoGrid minColumnWidth={260} gap={4}>
          {steps.map((step, i) => (
            <Stack key={step} gap={2}>
              <IconBadge>{i + 1}</IconBadge>
              <Text variant="title">{t[`${step}Title`]}</Text>
              <Text muted>{t[`${step}Body`]}</Text>
            </Stack>
          ))}
        </AutoGrid>
      </Stack>
    </Section>
  );
}
