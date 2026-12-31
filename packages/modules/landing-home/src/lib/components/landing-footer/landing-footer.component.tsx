import { Button, Section, Stack, Text } from '@product/shared-components';
import { useTranslations, type ComponentProps } from '@product/portal-sdk';
import { interpolate } from '@product/utils';
import { CUSTOMER_PORTAL_URL, OPERATIONS_PORTAL_URL } from '../../portal-urls';

export function LandingFooter({ id }: ComponentProps) {
  const translations = useTranslations(id);
  return (
    <Section tone="brand" width="narrow">
      <Stack align="center" gap={3}>
        <Text variant="heading" align="center">
          {translations.title}
        </Text>
        <Text variant="lead" inverse align="center">
          {translations.subtitle}
        </Text>
        <Stack direction="row" justify="center" wrap gap={2}>
          <Button variant="inverse" size="large" href={CUSTOMER_PORTAL_URL}>
            {translations.customer}
          </Button>
          <Button
            variant="outlineInverse"
            size="large"
            href={OPERATIONS_PORTAL_URL}
          >
            {translations.staff}
          </Button>
        </Stack>
        <Text variant="caption" inverse align="center">
          {interpolate(translations.copy, { year: new Date().getFullYear() })}
        </Text>
      </Stack>
    </Section>
  );
}
