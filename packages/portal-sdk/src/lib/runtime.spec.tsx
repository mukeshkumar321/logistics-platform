import type { ReactNode } from 'react';
import { act, render, renderHook, screen } from '@testing-library/react';
import {
  RegistryContext,
  Slot,
  useConfiguration,
  useTranslations,
  type ComponentRegistry,
} from './component-scope';
import {
  ConfigOverridesProvider,
  deepMerge,
  type ConfigOverrides,
} from './overrides';
import { PermissionsProvider, usePermissions } from './permissions';
import { publish, subscribe } from './events';
import type { ComponentExportModel, ComponentProps } from './module';

const Probe = ({ id }: ComponentProps) => {
  const t = useTranslations(id);
  const { configuration } = useConfiguration<{ color: string }>(id);
  return <p>{`${t.title}|${configuration.color}`}</p>;
};

const model: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'T.Probe.Component',
  component: Probe,
  defaults: {
    configuration: {
      type: 'CONFIGURATION',
      id: 'T.Probe.Configuration',
      value: { color: 'blue' },
    },
    translation: {
      type: 'TRANSLATION',
      id: 'T.Probe.Translations',
      value: { fallback: { title: 'Hello' }, 'de-de': { title: 'Hallo' } },
    },
  },
};
const registry: ComponentRegistry = {
  components: { [model.id]: model },
  configurations: { 'T.Probe.Configuration': { color: 'blue' } },
  datasources: {},
};

const mount = (
  overrides: ConfigOverrides = {},
  element = { id: 'e', type: model.id },
) =>
  render(
    <RegistryContext.Provider value={registry}>
      <ConfigOverridesProvider overrides={overrides}>
        <Slot element={element} />
      </ConfigOverridesProvider>
    </RegistryContext.Provider>,
  );

describe('component scope (plug and play)', () => {
  it('wires bundled translations and configuration by id', () => {
    mount();
    expect(screen.getByText('Hello|blue')).toBeInTheDocument();
  });
  it('applies the locale file, then the backend override on top', () => {
    mount({ locale: 'de-de' });
    expect(screen.getByText('Hallo|blue')).toBeInTheDocument();
    document.body.innerHTML = '';
    mount({
      locale: 'de-de',
      translations: { [model.id]: { title: 'Servus' } },
      configurations: { 'T.Probe.Configuration': { color: 'red' } },
    });
    expect(screen.getByText('Servus|red')).toBeInTheDocument();
  });
  it('also applies a backend override keyed by the translation id', () => {
    mount({
      locale: 'de-de',
      translations: { 'T.Probe.Translations': { title: 'Moin' } },
    });
    expect(screen.getByText('Moin|blue')).toBeInTheDocument();
  });
  it('lets a layout element point at another configuration id', () => {
    mount({ configurations: { 'T.Other.Configuration': { color: 'green' } } }, {
      id: 'e',
      type: model.id,
      configuration: 'T.Other.Configuration',
    } as never);
    expect(screen.getByText(/\|green$/)).toBeInTheDocument();
  });
  it('rejects a hook call with an id that is not the rendering component', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const Wrong = () => <p>{useTranslations('someone-else').title}</p>;
    const wrongModel: ComponentExportModel = {
      ...model,
      id: 'T.Wrong.Component',
      component: Wrong,
    };
    expect(() =>
      render(
        <RegistryContext.Provider
          value={{ ...registry, components: { [wrongModel.id]: wrongModel } }}
        >
          <Slot element={{ id: 'e', type: wrongModel.id }} />
        </RegistryContext.Provider>,
      ),
    ).toThrow(/someone-else/);
  });

  it('shows a message for an unregistered component id', () => {
    mount({}, { id: 'e', type: 'Nope.Component' });
    expect(
      screen.getByText('Unknown component: Nope.Component'),
    ).toBeInTheDocument();
  });
  it('throws a clear error when a hook is used outside a component scope', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => renderHook(() => useTranslations('x'))).toThrow(
      /portal runtime/,
    );
  });
});

describe('deepMerge', () => {
  it('merges objects key by key and replaces arrays and scalars', () => {
    expect(
      deepMerge(
        { a: { b: 1, c: 2 }, list: [1, 2], s: 'x' },
        { a: { b: 9 }, list: [3], s: undefined },
      ),
    ).toEqual({ a: { b: 9, c: 2 }, list: [3], s: 'x' });
  });
});

describe('permissions', () => {
  const wrapper =
    (permissions: string[]) =>
    ({ children }: { children: ReactNode }) => (
      <PermissionsProvider permissions={permissions}>
        {children}
      </PermissionsProvider>
    );
  it('treats no requirement as allowed and checks every listed permission', () => {
    const { result } = renderHook(() => usePermissions(), {
      wrapper: wrapper(['authenticated', 'dispatcher']),
    });
    expect(result.current.has(undefined)).toBe(true);
    expect(result.current.has([])).toBe(true);
    expect(result.current.has(['dispatcher'])).toBe(true);
    expect(result.current.has(['dispatcher', 'admin'])).toBe(false);
  });
});

describe('events', () => {
  it('delivers to subscribers until they unsubscribe', () => {
    const handler = jest.fn();
    const off = subscribe('t:event', handler);
    act(() => publish('t:event', { n: 1 }));
    off();
    act(() => publish('t:event', { n: 2 }));
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith({ n: 1 });
  });
});
