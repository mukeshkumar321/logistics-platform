import { IconButton } from '@product/shared-components';
import {
  useActionRunner,
  useConfiguration,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { NotificationsConfiguration } from './notifications.types';

export function Notifications({ id }: ComponentProps) {
  const { configuration } = useConfiguration<NotificationsConfiguration>(id);
  const { icon, action } = configuration;
  const t = useTranslations(id);
  const run = useActionRunner();
  return <IconButton icon={icon} label={t.label} onClick={() => run(action)} />;
}
