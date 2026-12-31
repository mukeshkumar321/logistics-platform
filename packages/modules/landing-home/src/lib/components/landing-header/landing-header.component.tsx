import {
  Button,
  Logo,
  Section,
  Container,
  Text,
} from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';
import type { LandingHeaderConfiguration } from './landing-header.types';

export function LandingHeader({ id }: ComponentProps) {
  const { configuration } = useConfiguration<LandingHeaderConfiguration>(id);
  const { logoSrc } = configuration;
  const translations = useTranslations(id);
  return (
    <Section compact>
      <Container direction="row" justify="between" align="center" wrap gap={2}>
        <Container direction="row" align="center" gap={1.5}>
          <Logo src={logoSrc} alt={translations.brand} />
          <Text variant="title">{translations.brand}</Text>
        </Container>
        <Container direction="row" align="center" wrap gap={1}>
          <Button variant="text" href="#features">
            {translations.features}
          </Button>
          <Button variant="text" href="#how">
            {translations.how}
          </Button>
          <Button variant="text" href="#track">
            {translations.track}
          </Button>
          <Button variant="secondary" href={CUSTOMER_PORTAL_URL}>
            {translations.login}
          </Button>
        </Container>
      </Container>
    </Section>
  );
}
