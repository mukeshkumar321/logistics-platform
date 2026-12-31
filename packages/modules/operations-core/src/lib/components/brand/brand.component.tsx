import { Logo, Stack, Text } from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { BrandConfiguration } from './brand.types';

// TODO: company logo and name come from the tenant (session) once auth exists.
export function Brand({ id }: ComponentProps) {
  const { configuration } = useConfiguration<BrandConfiguration>(id);
  const { logoSrc } = configuration;
  const t = useTranslations(id);
  return (
    <Stack direction="row" align="center" gap={2}>
      <Logo src={logoSrc} alt={t.brand} />
      <Text variant="title">{t.brand}</Text>
    </Stack>
  );
}
