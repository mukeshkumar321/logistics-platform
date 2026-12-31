import { NavLink, Stack, Surface } from '@product/shared-components';
import { useConfiguration, useNavigate, usePortalPath, useTranslations } from '@product/portal-sdk';
import bundledTranslations from './sidebar.translations.json';
import { SIDEBAR_CONFIGURATION } from './sidebar.configuration';

type Item = { key: string; icon?: string; path: string; disabled?: boolean };

/** Left navigation. Items come from configuration, labels from translations. Icons only on small screens. */
export function Sidebar() {
  const { items } = useConfiguration(SIDEBAR_CONFIGURATION.id, SIDEBAR_CONFIGURATION.value as { items: Item[] });
  const t = useTranslations('OperationsCore.Sidebar.Component', bundledTranslations);
  const { path: current, prefix } = usePortalPath();
  const navigate = useNavigate();

  return (
    <Surface as="aside" tone="subtle" border="right" width={{ xs: 72, md: 240 }} px={1.5} py={2}>
      <Stack as="nav" gap={0.5}>
        {items.map((item) => (
          <NavLink
            key={item.key}
            label={t[item.key] ?? item.key}
            icon={item.icon}
            href={prefix + item.path}
            active={current === item.path || current.startsWith(`${item.path}/`)}
            disabled={item.disabled}
            onNavigate={() => navigate(item.path)}
            collapseOnSmall
          />
        ))}
      </Stack>
    </Surface>
  );
}
