import {
  Icon,
  IconBadge,
  Menu,
  Container,
  Text,
} from '@product/shared-components';
import {
  useActionRunner,
  useConfiguration,
  usePermissions,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { useSidebarCollapsed } from '../../sidebar-state';
import type { UserMenuConfiguration } from './user-menu.types';

// TODO: name comes from the session once auth exists.
export function UserMenu({ id }: ComponentProps) {
  const { configuration } = useConfiguration<UserMenuConfiguration>(id);
  const { items, kebabIcon } = configuration;
  const t = useTranslations(id);
  const run = useActionRunner();
  const { has } = usePermissions();
  const collapsed = useSidebarCollapsed();

  const menuItems = items
    .filter((item) => has(item.permissions))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((item) => ({
      key: item.key,
      label: t[`item.${item.key}`] ?? item.key,
      icon: item.icon,
      emphasis: item.emphasis,
      onSelect: () => run(item.action),
    }));

  return (
    <Menu
      label={t.menuLabel}
      items={menuItems}
      placement="top-start"
      fullWidth
      trigger={
        <Container
          direction="row"
          align="center"
          justify={collapsed ? 'center' : 'start'}
          gap={1.5}
          grow
        >
          <IconBadge size="small">
            {t.userName.charAt(0).toUpperCase()}
          </IconBadge>
          {!collapsed && (
            <>
              <Container grow>
                <Text noWrap align="left">
                  {t.userName}
                </Text>
              </Container>
              <Icon icon={kebabIcon} />
            </>
          )}
        </Container>
      }
    />
  );
}
