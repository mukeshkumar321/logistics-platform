import { Logo, Container, Text } from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { useSidebarCollapsed } from '../../sidebar-state';
import type { BrandConfiguration } from './brand.types';

// TODO: company logo and name come from the tenant (session) once auth exists.
export function Brand({ id }: ComponentProps) {
  const { configuration } = useConfiguration<BrandConfiguration>(id);
  const { logoSrc, logoIcon } = configuration;
  const t = useTranslations(id);
  const collapsed = useSidebarCollapsed();
  return (
    <Container direction="row" align="center" gap={1.5}>
      <Logo src={logoSrc} icon={logoIcon} alt={t.brand} />
      {!collapsed && (
        <Text variant="title" noWrap>
          {t.brand}
        </Text>
      )}
    </Container>
  );
}
