import { IconButton } from '@product/shared-components';
import { useActionRunner, useConfiguration, useTranslations } from '@product/portal-sdk';
import type { NotificationsConfiguration } from './notifications.configuration';

export function Notifications() {
  const { icon, action } = useConfiguration<NotificationsConfiguration>();
  const t = useTranslations();
  const run = useActionRunner();
  return <IconButton icon={icon} label={t.label} onClick={() => run(action)} />;
}
