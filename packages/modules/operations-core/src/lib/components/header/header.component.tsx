import { IconBadge, Logo, Stack, Surface, Text } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';
import bundledTranslations from './header.translations.json';
import { HEADER_CONFIGURATION } from './header.configuration';

/** Top bar: company logo and name, and the signed-in user. TODO: company and user come from the session. */
export function Header() {
  const { logoSrc } = useConfiguration(HEADER_CONFIGURATION.id, HEADER_CONFIGURATION.value as { logoSrc: string });
  const t = useTranslations('OperationsCore.Header.Component', bundledTranslations);
  const initial = (t.userName ?? '?').charAt(0).toUpperCase();
  return (
    <Surface as="header" border="bottom" px={3} py={1.5}>
      <Stack direction="row" align="center" justify="between" gap={2}>
        <Stack direction="row" align="center" gap={2}>
          <Logo src={logoSrc} alt={t.brand} />
          <Text variant="title">{t.brand}</Text>
        </Stack>
        <Stack direction="row" align="center" gap={1.5}>
          <Stack align="end">
            <Text>{t.userName}</Text>
            <Text variant="caption" muted>{t.userRole}</Text>
          </Stack>
          <IconBadge size="small">{initial}</IconBadge>
        </Stack>
      </Stack>
    </Surface>
  );
}
