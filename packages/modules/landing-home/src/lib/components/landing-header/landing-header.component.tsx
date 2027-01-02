import {
  Button,
  Container,
  HeaderBar,
  Icon,
  Logo,
  Menu,
  Text,
} from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { CUSTOMER_PORTAL_URL } from '../../portal-urls';
import type { LandingHeaderConfiguration } from './landing-header.types';

// In-page anchors: the ids are set on the landing sections (features, how-it-works,
// track-shipment); the labels are the translations of the same name.
const LINKS = [
  { key: 'features', href: '#features' },
  { key: 'how', href: '#how' },
  { key: 'track', href: '#track' },
] as const;

export function LandingHeader({ id }: ComponentProps) {
  const { configuration } = useConfiguration<LandingHeaderConfiguration>(id);
  const { logoSrc, logoIcon } = configuration;
  const translations = useTranslations(id);
  return (
    <HeaderBar>
      <Container direction="row" justify="between" align="center" gap={2}>
        <Container direction="row" align="center" gap={1.5}>
          {/* decorative: the brand name is written next to it */}
          <Logo src={logoSrc} icon={logoIcon} alt="" />
          <Text variant="title" noWrap>
            {translations.brand}
          </Text>
        </Container>
        <Container
          as="nav"
          label={translations.navigation}
          direction="row"
          align="center"
          gap={1}
        >
          <Container direction="row" align="center" gap={1} visibleFrom="md">
            {LINKS.map(({ key, href }) => (
              <Button key={key} variant="text" href={href}>
                {translations[key]}
              </Button>
            ))}
            <Button variant="secondary" href={CUSTOMER_PORTAL_URL}>
              {translations.login}
            </Button>
          </Container>
          <Container direction="row" align="center" hiddenFrom="md">
            <Menu
              label={translations.menu}
              trigger={<Icon icon={{ type: 'svg', name: 'menu' }} />}
              items={[
                ...LINKS.map(({ key, href }) => ({
                  key,
                  label: translations[key],
                  href,
                })),
                {
                  key: 'login',
                  label: translations.login,
                  href: CUSTOMER_PORTAL_URL,
                  emphasis: true,
                },
              ]}
            />
          </Container>
        </Container>
      </Container>
    </HeaderBar>
  );
}
