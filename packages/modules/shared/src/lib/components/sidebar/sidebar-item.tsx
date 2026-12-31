import { NavLink } from '@product/shared-components';
import {
  useActionRunner,
  useCurrentRoute,
  useRouteHref,
} from '@product/portal-sdk';
import type { SidebarItem as SidebarItemConfig } from './sidebar.types';

type Props = {
  item: SidebarItemConfig;
  label: string;
  collapsed: boolean;
  onActivate?: () => void;
};

export function SidebarItem({ item, label, collapsed, onActivate }: Props) {
  const href = useRouteHref(item.target);
  const current = useCurrentRoute();
  const run = useActionRunner();
  const { action } = item;

  return (
    <NavLink
      label={label}
      icon={item.icon}
      href={action ? '#' : (href ?? '#')}
      active={!!item.target && current?.id === item.target}
      disabled={item.disabled || (!action && href === undefined)}
      collapsed={collapsed}
      onNavigate={
        action || item.target
          ? () => {
              run(
                action ?? { type: 'navigate', target: item.target as string },
              );
              onActivate?.();
            }
          : undefined
      }
    />
  );
}
