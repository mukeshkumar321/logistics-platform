import { useEffect, useRef, useState } from 'react';
import {
  Container,
  Drawer,
  IconButton,
  Surface,
  useTokens,
} from '@product/shared-components';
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
    menuIcons,
    top,
    bottom,
    items,
  } = configuration;
  const t = useTranslations(id);
  const { layout } = useTokens();
  const { has } = usePermissions();
  const currentRouteId = useCurrentRoute()?.id;
  const [collapsed, setCollapsed] = useState(
    () =>
      collapsedByDefault ||
      (!!currentRouteId && collapsedOnRoutes.includes(currentRouteId)),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => setDrawerOpen(false), [currentRouteId]);
  // The page layout persists across navigation, so the collapse rule is applied
  // when the route changes, but only around routes listed in collapsedOnRoutes:
  // entering one collapses the sidebar, leaving one restores the default. On any
  // other navigation the sidebar keeps the state the user chose.
  const previousRouteId = useRef(currentRouteId);
  useEffect(() => {
    const before = previousRouteId.current;
    previousRouteId.current = currentRouteId;
    if (before === currentRouteId) return;
    if (currentRouteId && collapsedOnRoutes.includes(currentRouteId))
      setCollapsed(true);
    else if (before && collapsedOnRoutes.includes(before))
      setCollapsed(collapsedByDefault);
  }, [currentRouteId]);

  const slots = (list: SidebarSlot[]) =>
    list
      .filter((slot) => has(slot.permissions))
      .sort(byPosition)
      .map((slot) => <Slot key={slot.id} element={slot} />);

  const navigation = (isCollapsed: boolean, onActivate?: () => void) =>
    items
      .filter((item) => has(item.permissions))
      .sort(byPosition)
      .map((item) => (
        <SidebarItem
          key={item.key}
          item={item}
          label={t[item.label ?? item.key] ?? item.key}
          collapsed={isCollapsed}
          onActivate={onActivate}
        />
      ));

  return (
    <>
      <SidebarStateProvider value={{ collapsed }}>
        <Surface
          as="aside"
          visibleFrom="md"
          tone="subtle"
          border="right"
          width={collapsed ? layout.sidebarCollapsedWidth : layout.sidebarWidth}
          px={1.5}
          py={1.5}
        >
          <Container grow justify="between" gap={2}>
            <Container gap={2}>
              <Container
                direction="row"
                align="center"
                justify="between"
                gap={1}
              >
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
                {navigation(collapsed)}
              </Container>
            </Container>
            <Container divider="top" pt={1.5}>
              {slots(bottom)}
            </Container>
          </Container>
        </Surface>
      </SidebarStateProvider>

      <Surface as="header" hiddenFrom="md" border="bottom" px={2} py={1.5}>
        <Container direction="row" align="center" justify="between">
          <SidebarStateProvider value={{ collapsed: false }}>
            {slots(top)}
          </SidebarStateProvider>
          <IconButton
            icon={menuIcons.open}
            label={t.openMenu}
            onClick={() => setDrawerOpen(true)}
          />
        </Container>
      </Surface>
      <Drawer
        open={drawerOpen}
        onClose={closeDrawer}
        label={t.menu}
        side="right"
      >
        <Container px={2} py={2} gap={2}>
          <Container direction="row" justify="end">
            <IconButton
              icon={menuIcons.close}
              label={t.closeMenu}
              onClick={closeDrawer}
            />
          </Container>
          <SidebarStateProvider
            value={{ collapsed: false, mobilePart: 'header' }}
          >
            {slots(bottom)}
          </SidebarStateProvider>
          <Container as="nav" gap={0.5}>
            {navigation(false, closeDrawer)}
          </Container>
          <SidebarStateProvider
            value={{
              collapsed: false,
              mobilePart: 'items',
              close: closeDrawer,
            }}
          >
            {slots(bottom)}
          </SidebarStateProvider>
        </Container>
      </Drawer>
    </>
  );
}
