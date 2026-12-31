import { Button, Logo, Section, Stack, Text } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';

export function LandingHeader() {
  const { logoSrc } = useConfiguration<{ logoSrc: string }>();
  const translations = useTranslations();
  return (
    <Section compact>
      <Stack direction="row" justify="between" align="center" wrap gap={2}>
        <Stack direction="row" align="center" gap={1.5}>
          <Logo src={logoSrc} alt={translations.brand} />
          <Text variant="title">{translations.brand}</Text>
        </Stack>
        <Stack direction="row" align="center" wrap gap={1}>
          <Button variant="text" href="#features">{translations.features}</Button>
          <Button variant="text" href="#how">{translations.how}</Button>
          <Button variant="text" href="#track">{translations.track}</Button>
          <Button variant="secondary" href={CUSTOMER_PORTAL_URL}>{translations.login}</Button>
        </Stack>
      </Stack>
    </Section>
  );
}
