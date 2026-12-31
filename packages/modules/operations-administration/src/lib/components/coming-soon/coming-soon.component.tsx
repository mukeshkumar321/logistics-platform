import { EmptyState } from '@product/shared-components';
import { useConfiguration, useTranslations } from '@product/portal-sdk';
import bundledTranslations from './coming-soon.translations.json';
import { COMING_SOON_CONFIGURATION } from './coming-soon.configuration';

/** Placeholder page until the real administration screens are built. Replace it in the layout when they exist. */
export function ComingSoon() {
  const { icon } = useConfiguration(COMING_SOON_CONFIGURATION.id, COMING_SOON_CONFIGURATION.value as { icon: string });
  const t = useTranslations('OperationsAdministration.ComingSoon.Component', bundledTranslations);
  return <EmptyState icon={icon} title={t.title} description={t.description} badge={t.badge} />;
}
