import { Logo, Stack, Text } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';

// TODO: company logo and name come from the tenant (session) once auth exists.
export function Brand() {
  const { logoSrc } = useConfiguration<{ logoSrc: string }>();
  const t = useTranslations();
  return (
    <Stack direction="row" align="center" gap={2}>
      <Logo src={logoSrc} alt={t.brand} />
      <Text variant="title">{t.brand}</Text>
    </Stack>
  );
}
