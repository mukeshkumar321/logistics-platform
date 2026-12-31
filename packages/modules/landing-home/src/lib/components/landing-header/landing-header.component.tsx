import { Button, Logo, Section, Stack, Text } from '@product/shared-components';
import bundledTranslations from './landing-header.translations.json';
import { useConfiguration, useTranslations } from '@product/portal-sdk';
import { LANDING_HEADER_CONFIGURATION } from './landing-header.configuration';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';

export function LandingHeader() {
  const { logoSrc } = useConfiguration(LANDING_HEADER_CONFIGURATION.id, LANDING_HEADER_CONFIGURATION.value as { logoSrc: string });
  const translations = useTranslations('LandingHome.LandingHeader.Component', bundledTranslations);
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
