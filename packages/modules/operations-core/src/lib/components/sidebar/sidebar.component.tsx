import { useState } from 'react';
import { IconButton, Stack, Surface } from '@product/shared-components';
import {
  useConfiguration,
  useCurrentRoute,
  usePermissions,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { SidebarItem } from './sidebar-item';
import type { SidebarConfiguration } from './sidebar.types';

export function Sidebar({ id }: ComponentProps) {
  const { configuration } = useConfiguration<SidebarConfiguration>(id);
  const {
    collapsible,
    collapsedByDefault,
    collapsedOnRoutes,
    toggleIcons,
    items,
  } = configuration;
  const t = useTranslations(id);
  const { has } = usePermissions();
  const currentRouteId = useCurrentRoute()?.id;
  const [collapsed, setCollapsed] = useState(
    () =>
      collapsedByDefault ||
      (!!currentRouteId && collapsedOnRoutes.includes(currentRouteId)),
  );

  const visible = items
    .filter((item) => has(item.permissions))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <Surface
      as="aside"
      tone="subtle"
      border="right"
      width={{ xs: 72, md: collapsed ? 72 : 240 }}
      px={1.5}
      py={2}
    >
      <Stack grow justify="between" gap={2}>
        <Stack as="nav" gap={0.5}>
          {visible.map((item) => (
            <SidebarItem
              key={item.key}
              item={item}
              label={t[item.label ?? item.key] ?? item.key}
              collapsed={collapsed}
            />
          ))}
        </Stack>
        {collapsible && (
          <Stack align={collapsed ? 'center' : 'end'}>
            <IconButton
              icon={collapsed ? toggleIcons.expand : toggleIcons.collapse}
              label={collapsed ? t.expand : t.collapse}
              onClick={() => setCollapsed((value) => !value)}
            />
          </Stack>
        )}
      </Stack>
    </Surface>
  );
}
