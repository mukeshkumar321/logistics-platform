import { fireEvent, render, screen } from '@testing-library/react';
import {
  ConfigOverridesProvider,
  RegistryContext,
  Slot,
} from '@product/portal-sdk';
import { ThemeProvider } from '@product/shared-components';
import { LANDING_HEADER_COMPONENT } from './bootstrap';

jest.mock('next/router', () => ({
  useRouter: () => ({ push: jest.fn(), asPath: '/' }),
}));

const registry = {
  components: { [LANDING_HEADER_COMPONENT.id]: LANDING_HEADER_COMPONENT },
  configurations: {},
  datasources: {},
};

const mount = () =>
  render(
    <ThemeProvider>
      <RegistryContext.Provider value={registry}>
        <ConfigOverridesProvider overrides={{}}>
          <Slot element={{ id: 'h', type: LANDING_HEADER_COMPONENT.id }} />
        </ConfigOverridesProvider>
      </RegistryContext.Provider>
    </ThemeProvider>,
  );

describe('LandingHeader', () => {
  it('is a sticky banner with the brand, the anchor links and the login button', () => {
    mount();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByText('ShipFlow')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Features' })).toHaveAttribute(
      'href',
      '#features',
    );
    expect(screen.getByRole('link', { name: 'How it works' })).toHaveAttribute(
      'href',
      '#how',
    );
    expect(screen.getByRole('link', { name: 'Track' })).toHaveAttribute(
      'href',
      '#track',
    );
    expect(
      screen.getByRole('link', { name: 'Customer login' }),
    ).toBeInTheDocument();
  });

  it('has a named navigation landmark', () => {
    mount();
    expect(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    ).toBeInTheDocument();
  });

  it('offers the anchors and the login as native links in a menu for small screens', () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(
      screen.getByRole('menuitem', { name: 'How it works' }),
    ).toHaveAttribute('href', '#how');
    expect(
      screen.getByRole('menuitem', { name: 'Customer login' }),
    ).toHaveAttribute('href', '/tracking');
  });

  it('draws the logo mark as decoration, since the brand name is written next to it', () => {
    mount();
    expect(screen.queryByRole('img', { name: 'ShipFlow' })).toBeNull();
    expect(screen.getByText('ShipFlow')).toBeInTheDocument();
  });
});
