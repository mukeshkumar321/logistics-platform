import { EmptyState, type IconConfig } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';

export function ComingSoon() {
  const { icon } = useConfiguration<{ icon: IconConfig }>();
  const t = useTranslations();
  return <EmptyState icon={icon} title={t.title} description={t.description} badge={t.badge} />;
}
