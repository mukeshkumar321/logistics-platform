import { Button, EmptyState } from '@product/shared-components';
import {
  useActionRunner,
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { EmptyPageConfiguration } from './empty-page.types';

export function EmptyPage({ id }: ComponentProps) {
  const { configuration } = useConfiguration<EmptyPageConfiguration>(id);
  const t = useTranslations(id);
  const run = useActionRunner();
  const { icon, illustration, action } = configuration;
  return (
    <EmptyState
      icon={icon}
      illustration={illustration}
      title={t.title}
      description={t.description}
      action={action && <Button onClick={() => run(action)}>{t.action}</Button>}
    />
  );
}
