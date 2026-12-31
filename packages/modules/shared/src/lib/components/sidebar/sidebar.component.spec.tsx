import { fireEvent, render, screen, within } from '@testing-library/react';
import {
  ConfigOverridesProvider,
  PermissionsProvider,
  RegistryContext,
  Slot,
  subscribe,
  type ConfigOverrides,
  type SegmentsType,
} from '@product/portal-sdk';
import { BRAND_COMPONENT } from '../brand/bootstrap';
import { USER_MENU_COMPONENT } from '../user-menu/bootstrap';
import { SIDEBAR_COMPONENT } from './bootstrap';

const push = jest.fn();
let asPath = '/fleet';
jest.mock('next/router', () => ({ useRouter: () => ({ push, asPath }) }));

const segment = (id: string, path: string) => ({
  id,
  path,
  name: id,
  type: 'RowLayout',
  isActive: true,
  props: {},
});
const routes: SegmentsType = {
  root: { ...segment('root', ''), children: ['R.Dash', 'R.Fleet', 'R.Admin'] },
  'R.Dash': segment('R.Dash', '/dashboard'),
  'R.Fleet': segment('R.Fleet', '/fleet'),
  'R.Admin': segment('R.Admin', '/admin'),
};

const registry = {
  components: {
    [SIDEBAR_COMPONENT.id]: SIDEBAR_COMPONENT,
    [BRAND_COMPONENT.id]: BRAND_COMPONENT,
    [USER_MENU_COMPONENT.id]: USER_MENU_COMPONENT,
  },
  configurations: {},
  datasources: {},
};

const mount = (
  configuration: unknown,
  permissions = ['authenticated'],
  userMenu?: unknown,
) =>
  render(
    <RegistryContext.Provider value={registry}>
      <PermissionsProvider permissions={permissions}>
        <ConfigOverridesProvider
          overrides={
            {
              routes,
              configurations: {
                'Shared.Sidebar.Configuration': configuration,
                ...(userMenu
                  ? { 'Shared.UserMenu.Configuration': userMenu }
                  : {}),
              },
            } satisfies ConfigOverrides
          }
        >
          <Slot element={{ id: 's', type: SIDEBAR_COMPONENT.id }} />
        </ConfigOverridesProvider>
      </PermissionsProvider>
    </RegistryContext.Provider>,
  );

const items = () =>
  within(screen.getByRole('navigation'))
    .getAllByRole('link')
    .map((a) => a.getAttribute('aria-label'));

beforeEach(() => {
  push.mockReset();
  asPath = '/fleet';
});

describe('Sidebar (configuration driven)', () => {
  it('builds links from route ids, ordered by position, and marks the current route', () => {
    mount({
      items: [
        { key: 'administration', position: 2, target: 'R.Admin' },
        { key: 'dashboard', position: 0, target: 'R.Dash' },
        { key: 'fleet', position: 1, target: 'R.Fleet' },
      ],
    });
    expect(items()).toEqual(['Dashboard', 'Fleet', 'Administration']);
    expect(screen.getByRole('link', { name: 'Fleet' })).toHaveAttribute(
      'href',
      '/fleet',
    );
    expect(screen.getByRole('link', { name: 'Fleet' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('hides items the user lacks permission for', () => {
    mount({
      items: [
        { key: 'dashboard', target: 'R.Dash' },
        { key: 'administration', target: 'R.Admin', permissions: ['admin'] },
      ],
    });
    expect(items()).toEqual(['Dashboard']);
  });

  it('navigates client-side without a reload on a plain click', () => {
    mount({ items: [{ key: 'dashboard', target: 'R.Dash' }] });
    fireEvent.click(screen.getByRole('link', { name: 'Dashboard' }));
    expect(push).toHaveBeenCalledWith('/dashboard');
  });

  it('runs a configured action instead of navigating', () => {
    const seen = jest.fn();
    const off = subscribe('help:open', seen);
    mount({
      items: [
        {
          key: 'dashboard',
          action: {
            type: 'event',
            name: 'help:open',
            payload: { from: 'sidebar' },
          },
        },
      ],
    });
    fireEvent.click(screen.getByRole('link', { name: 'Dashboard' }));
    off();
    expect(seen).toHaveBeenCalledWith({ from: 'sidebar' });
    expect(push).not.toHaveBeenCalled();
  });

  it('collapses and expands from the toggle, and can start collapsed by config', () => {
    mount({
      collapsible: true,
      items: [{ key: 'dashboard', target: 'R.Dash' }],
    });
    fireEvent.click(screen.getByRole('button', { name: 'Collapse menu' }));
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
    document.body.innerHTML = '';
    mount({ collapsible: true, collapsedByDefault: true, items: [] });
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
  });

  it('starts collapsed on routes listed in collapsedOnRoutes and has no toggle when not collapsible', () => {
    mount({ collapsible: true, collapsedOnRoutes: ['R.Fleet'], items: [] });
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
    document.body.innerHTML = '';
    mount({ collapsible: false, items: [] });
    expect(
      screen.queryByRole('button', { name: /(Collapse|Expand) menu/ }),
    ).not.toBeInTheDocument();
  });

  it('places the brand at the top and the account menu at the bottom, from configuration', () => {
    mount({ items: [] });
    expect(screen.getByText('Acme Logistics')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Account menu' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Dispatcher')).toBeInTheDocument();
  });

  it('shows only the logo and avatar when collapsed, and still offers the menu', () => {
    mount({ collapsedByDefault: true, items: [] });
    expect(screen.queryByText('Acme Logistics')).not.toBeInTheDocument();
    expect(screen.queryByText('Dispatcher')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Account menu' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
  });

  it('lets a client leave the slots empty', () => {
    mount({ top: [], bottom: [], items: [] });
    expect(screen.queryByText('Acme Logistics')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Account menu' }),
    ).not.toBeInTheDocument();
  });

  it('lets a portal add account menu entries through its configuration', () => {
    mount({ items: [] }, ['authenticated'], {
      items: [
        {
          key: 'settings',
          position: 0,
          action: { type: 'event', name: 'settings:open' },
        },
      ],
    });
    fireEvent.click(screen.getByRole('button', { name: 'Account menu' }));
    expect(
      screen.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Settings']);
  });

  it('opens the account menu upwards with its items and runs the configured action', () => {
    const seen = jest.fn();
    const off = subscribe('profile:open', seen);
    mount({ items: [] });
    fireEvent.click(screen.getByRole('button', { name: 'Account menu' }));
    expect(
      screen.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual([
      expect.stringContaining('My Profile'),
      expect.stringContaining('FAQ'),
      'Logout',
    ]);
    fireEvent.click(screen.getByRole('menuitem', { name: /My Profile/ }));
    off();
    expect(seen).toHaveBeenCalled();
  });
});
