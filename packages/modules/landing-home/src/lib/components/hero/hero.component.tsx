import { Button, Section, Container, Text } from '@product/shared-components';
import { useTranslations, type ComponentProps } from '@product/portal-sdk';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';

export function Hero({ id }: ComponentProps) {
  const translations = useTranslations(id);
  return (
    <Section tone="brand" width="medium">
      <Container align="center" gap={3}>
        <Text variant="caption" inverse align="center">
          {translations.eyebrow}
        </Text>
        <Text variant="display" align="center">
          {translations.title}
        </Text>
        <Text variant="lead" inverse align="center">
          {translations.subtitle}
        </Text>
        <Container direction="row" justify="center" wrap gap={2}>
          <Button variant="inverse" size="large" href="#track">
            {translations.primary}
          </Button>
          <Button
            variant="outlineInverse"
            size="large"
            href={CUSTOMER_PORTAL_URL}
          >
            {translations.secondary}
          </Button>
        </Container>
      </Container>
    </Section>
  );
}
