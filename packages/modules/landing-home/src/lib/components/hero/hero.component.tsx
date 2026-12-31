import { Button, Section, Stack, Text } from '@product/shared-components';
import bundledTranslations from './hero.translations.json';
import deDe from './hero.translations.de-de.json';
import { useTranslations } from '@product/portal-sdk';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';

const localized = { 'de-de': deDe };

export function Hero() {
  const translations = useTranslations('LandingHome.Hero.Component', bundledTranslations, localized);
  return (
    <Section tone="brand" width="medium">
      <Stack align="center" gap={3}>
        <Text variant="caption" inverse align="center">{translations.eyebrow}</Text>
        <Text variant="display" align="center">{translations.title}</Text>
        <Text variant="lead" inverse align="center">{translations.subtitle}</Text>
        <Stack direction="row" justify="center" wrap gap={2}>
          <Button variant="inverse" size="large" href="#track">{translations.primary}</Button>
          <Button variant="outlineInverse" size="large" href={CUSTOMER_PORTAL_URL}>{translations.secondary}</Button>
        </Stack>
      </Stack>
    </Section>
  );
}
