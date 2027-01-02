import { fireEvent, render, screen } from '@testing-library/react';
import {
  ConfigOverridesProvider,
  RegistryContext,
  Slot,
  type ConfigOverrides,
} from '@product/portal-sdk';
import { NOT_FOUND_COMPONENT } from './bootstrap';

const push = jest.fn();
jest.mock('next/router', () => ({
  useRouter: () => ({ push, asPath: '/nope' }),
}));

const registry = {
  components: {
    [NOT_FOUND_COMPONENT.id]: NOT_FOUND_COMPONENT,
  },
  configurations: {},
  datasources: {},
};

const mount = (overrides: ConfigOverrides = {}) =>
  render(
    <RegistryContext.Provider value={registry}>
      <ConfigOverridesProvider
        overrides={{
          routes: {
            'R.Home': {
              id: 'R.Home',
              path: '/home',
              type: 'RowLayout',
              isActive: true,
              props: {},
            },
          },
          ...overrides,
        }}
      >
        <Slot element={{ id: 'e', type: NOT_FOUND_COMPONENT.id }} />
      </ConfigOverridesProvider>
    </RegistryContext.Provider>,
  );

beforeEach(() => push.mockReset());

describe('Shared.NotFound', () => {
  it('shows the page illustration, not the icon, by default', () => {
    const { container } = mount();
    expect(
      container.querySelector('svg[viewBox="0 0 240 160"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('svg[viewBox="0 0 24 24"]'),
    ).not.toBeInTheDocument();
  });

  it('falls back to the icon when the configured illustration name is unknown', () => {
    const { container } = mount({
      configurations: {
        'Shared.NotFound.Configuration': { illustration: { name: 'nope' } },
      },
    });
    expect(
      container.querySelector('svg[viewBox="0 0 240 160"]'),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector('svg[viewBox="0 0 24 24"]'),
    ).toBeInTheDocument();
  });

  it('falls back to the icon when configuration removes the illustration', () => {
    const { container } = mount({
      configurations: {
        'Shared.NotFound.Configuration': { illustration: null },
      },
    });
    expect(
      container.querySelector('svg[viewBox="0 0 240 160"]'),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector('svg[viewBox="0 0 24 24"]'),
    ).toBeInTheDocument();
  });

  it('shows the message and no button by default', () => {
    const { container } = mount();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows a button that runs the configured action', () => {
    mount({
      configurations: {
        'Shared.NotFound.Configuration': {
          action: { type: 'navigate', target: 'R.Home' },
        },
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Go to home' }));
    expect(push).toHaveBeenCalledWith('/home');
  });

  it('takes its texts from translation overrides', () => {
    mount({
      translations: { 'Shared.NotFound.Translations': { title: 'Lost?' } },
    });
    expect(screen.getByText('Lost?')).toBeInTheDocument();
  });
});
