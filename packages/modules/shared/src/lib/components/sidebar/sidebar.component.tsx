import { useState } from 'react';
import { IconButton, Container, Surface } from '@product/shared-components';
import {
  Slot,
  useConfiguration,
  useCurrentRoute,
  usePermissions,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import { SidebarStateProvider } from '../../sidebar-state';
import { SidebarItem } from './sidebar-item';
import type { SidebarConfiguration, SidebarSlot } from './sidebar.types';

const byPosition = <T extends { position?: number }>(a: T, b: T) =>
  (a.position ?? 0) - (b.position ?? 0);

export function Sidebar({ id }: ComponentProps) {
  const { configuration } = useConfiguration<SidebarConfiguration>(id);
  const {
    collapsible,
    collapsedByDefault,
    collapsedOnRoutes,
    toggleIcons,
    top,
    bottom,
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

  const slots = (list: SidebarSlot[]) =>
    list
      .filter((slot) => has(slot.permissions))
      .sort(byPosition)
      .map((slot) => <Slot key={slot.id} element={slot} />);

  return (
    <SidebarStateProvider value={{ collapsed }}>
      <Surface
        as="aside"
        tone="subtle"
        border="right"
        width={{ xs: 72, md: collapsed ? 72 : 240 }}
        px={1.5}
        py={1.5}
      >
        <Container grow justify="between" gap={2}>
          <Container gap={2}>
            <Container direction="row" align="center" justify="between" gap={1}>
              <Container
                direction="row"
                align="center"
                justify={collapsed ? 'center' : 'start'}
                grow
              >
                {slots(top)}
              </Container>
              {collapsible && (
                <IconButton
                  variant={collapsed ? 'floating' : 'plain'}
                  icon={collapsed ? toggleIcons.expand : toggleIcons.collapse}
                  label={collapsed ? t.expand : t.collapse}
                  onClick={() => setCollapsed((value) => !value)}
                />
              )}
            </Container>
            <Container as="nav" gap={0.5}>
              {items
                .filter((item) => has(item.permissions))
                .sort(byPosition)
                .map((item) => (
                  <SidebarItem
                    key={item.key}
                    item={item}
                    label={t[item.label ?? item.key] ?? item.key}
                    collapsed={collapsed}
                  />
                ))}
            </Container>
          </Container>
          <Container divider="top" pt={1.5}>
            {slots(bottom)}
          </Container>
        </Container>
      </Surface>
    </SidebarStateProvider>
  );
}
