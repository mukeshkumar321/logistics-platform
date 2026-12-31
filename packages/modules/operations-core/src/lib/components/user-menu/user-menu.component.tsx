import { IconBadge, Menu, Stack, Text } from '@product/shared-components';
import {
  useActionRunner,
  useConfiguration,
  usePermissions,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { UserMenuConfiguration } from './user-menu.types';

// TODO: name and role come from the session once auth exists.
export function UserMenu({ id }: ComponentProps) {
  const { configuration } = useConfiguration<UserMenuConfiguration>(id);
  const { items } = configuration;
  const t = useTranslations(id);
  const run = useActionRunner();
  const { has } = usePermissions();

  const menuItems = items
    .filter((item) => has(item.permissions))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((item) => ({
      key: item.key,
      label: t[`item.${item.key}`] ?? item.key,
      icon: item.icon,
      onSelect: () => run(item.action),
    }));

  return (
    <Menu
      label={t.menuLabel}
      items={menuItems}
      trigger={
        <Stack direction="row" align="center" gap={1.5}>
          <Stack align="end">
            <Text>{t.userName}</Text>
            <Text variant="caption" muted>
              {t.userRole}
            </Text>
          </Stack>
          <IconBadge size="small">
            {t.userName.charAt(0).toUpperCase()}
          </IconBadge>
        </Stack>
      }
    />
  );
}
