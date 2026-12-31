import {
  Button,
  Container,
  Icon,
  IconBadge,
  Menu,
  NavLink,
  Text,
} from '@product/shared-components';
import {
  useActionRunner,
  useConfiguration,
  usePermissions,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { useSidebarState } from '../../sidebar-state';
import type { UserMenuConfiguration } from './user-menu.types';

// TODO: name comes from the session once auth exists.
export function UserMenu({ id }: ComponentProps) {
  const { configuration } = useConfiguration<UserMenuConfiguration>(id);
  const { items, kebabIcon } = configuration;
  const t = useTranslations(id);
  const run = useActionRunner();
  const { has } = usePermissions();
  const { collapsed, mobilePart, close } = useSidebarState();

  const entries = items
    .filter((item) => has(item.permissions))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((item) => ({
      key: item.key,
      label: t[`item.${item.key}`] ?? item.key,
      icon: item.icon,
      emphasis: item.emphasis,
      onSelect: () => {
        run(item.action);
        close?.();
      },
    }));

  const avatar = (
    <IconBadge size="small">{t.userName.charAt(0).toUpperCase()}</IconBadge>
  );

  if (mobilePart === 'header') {
    return (
      <Container direction="row" align="center" gap={1.5}>
        {avatar}
        <Text noWrap>{t.userName}</Text>
      </Container>
    );
  }

  if (mobilePart === 'items') {
    return (
      <Container gap={1}>
        <Container divider="top" pt={1} gap={0.5}>
          {entries
            .filter((entry) => !entry.emphasis)
            .map((entry) => (
              <NavLink
                key={entry.key}
                label={entry.label}
                icon={entry.icon}
                href="#"
                onNavigate={entry.onSelect}
              />
            ))}
        </Container>
        <Container divider="top" pt={1} align="center">
          {entries
            .filter((entry) => entry.emphasis)
            .map((entry) => (
              <Button key={entry.key} variant="text" onClick={entry.onSelect}>
                {entry.label}
              </Button>
            ))}
        </Container>
      </Container>
    );
  }

  return (
    <Menu
      label={t.menuLabel}
      items={entries}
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
          {avatar}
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
