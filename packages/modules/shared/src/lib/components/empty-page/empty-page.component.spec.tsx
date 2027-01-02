import { fireEvent, render, screen } from '@testing-library/react';
import {
  ConfigOverridesProvider,
  RegistryContext,
  Slot,
  type ConfigOverrides,
} from '@product/portal-sdk';
import { EMPTY_PAGE_COMPONENT } from './bootstrap';

const push = jest.fn();
jest.mock('next/router', () => ({
  useRouter: () => ({ push, asPath: '/nope' }),
}));

const registry = {
  components: {
    [EMPTY_PAGE_COMPONENT.id]: EMPTY_PAGE_COMPONENT,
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
        <Slot element={{ id: 'e', type: EMPTY_PAGE_COMPONENT.id }} />
      </ConfigOverridesProvider>
    </RegistryContext.Provider>,
  );

beforeEach(() => push.mockReset());

describe('Shared.EmptyPage', () => {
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
        'Shared.EmptyPage.Configuration': { illustration: { name: 'nope' } },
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
        'Shared.EmptyPage.Configuration': { illustration: null },
      },
    });
    expect(
      container.querySelector('svg[viewBox="0 0 240 160"]'),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector('svg[viewBox="0 0 24 24"]'),
    ).toBeInTheDocument();
  });

  it('shows the default empty message', () => {
    mount();
    expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('can be given a button through configuration', () => {
    mount({
      configurations: {
        'Shared.EmptyPage.Configuration': {
          action: { type: 'navigate', target: 'R.Home' },
        },
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Get started' }));
    expect(push).toHaveBeenCalledWith('/home');
  });
});
