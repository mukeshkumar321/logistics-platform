import {
  AutoGrid,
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
import type { HowItWorksConfiguration } from './how-it-works.types';

export function HowItWorks({ id }: ComponentProps) {
  const { configuration } = useConfiguration<HowItWorksConfiguration>(id);
  const { steps } = configuration;
  const t = useTranslations(id);
  return (
    <Section tone="tinted" id="how">
      <Container gap={5}>
        <Container align="center" gap={1}>
          <Text variant="heading" align="center">
            {t.title}
          </Text>
          <Text variant="lead" muted align="center">
            {t.subtitle}
          </Text>
        </Container>
        <AutoGrid minColumnWidth={260} gap={4}>
          {steps.map((step, i) => (
            <Container key={step} gap={2}>
              <IconBadge>{i + 1}</IconBadge>
              <Text variant="title">{t[`${step}Title`]}</Text>
              <Text muted>{t[`${step}Body`]}</Text>
            </Container>
          ))}
        </AutoGrid>
      </Container>
    </Section>
  );
}
