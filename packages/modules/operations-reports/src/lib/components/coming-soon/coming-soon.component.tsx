import { EmptyState } from '@product/shared-components';
import {
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { ComingSoonConfiguration } from './coming-soon.types';

export function ComingSoon({ id }: ComponentProps) {
  const { configuration } = useConfiguration<ComingSoonConfiguration>(id);
  const { icon, illustration } = configuration;
  const t = useTranslations(id);
  return (
    <EmptyState
      icon={icon}
      illustration={illustration}
      title={t.title}
      description={t.description}
      badge={t.badge}
    />
  );
}
