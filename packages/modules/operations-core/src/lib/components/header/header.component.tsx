import { Stack, Surface } from '@product/shared-components';
import {
  Slot,
  useConfiguration,
  usePermissions,
  type ComponentProps,
} from '@product/portal-sdk';
import type { HeaderConfiguration, HeaderElement } from './header.types';

export function Header({ id }: ComponentProps) {
  const { configuration } = useConfiguration<HeaderConfiguration>(id);
  const { elements } = configuration;
  const { has } = usePermissions();
  const section = (name: HeaderElement['section']) =>
    elements
      .filter((el) => el.section === name && has(el.permissions))
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((el) => <Slot key={el.id} element={el} />);

  return (
    <Surface as="header" border="bottom" px={3} py={1.5}>
      <Stack direction="row" align="center" justify="between" gap={2}>
        <Stack direction="row" align="center" gap={2}>
          {section('left')}
        </Stack>
        <Stack direction="row" align="center" gap={1}>
          {section('right')}
        </Stack>
      </Stack>
    </Surface>
  );
}
