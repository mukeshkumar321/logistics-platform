import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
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

const ui = (
  configuration: unknown,
  permissions = ['authenticated'],
  userMenu?: unknown,
) => (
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
  </RegistryContext.Provider>
);
const mount = (...args: Parameters<typeof ui>) => render(ui(...args));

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

  it('re-applies collapsedOnRoutes when the route changes', () => {
    const config = {
      collapsible: true,
      collapsedOnRoutes: ['R.Fleet'],
      items: [],
    };
    asPath = '/dashboard';
    const view = mount(config);
    expect(
      screen.getByRole('button', { name: 'Collapse menu' }),
    ).toBeInTheDocument();
    asPath = '/fleet';
    view.rerender(ui(config));
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
    asPath = '/dashboard';
    view.rerender(ui(config));
    expect(
      screen.getByRole('button', { name: 'Collapse menu' }),
    ).toBeInTheDocument();
  });

  it('keeps a sidebar the user collapsed when navigating between other routes', () => {
    const config = {
      collapsible: true,
      collapsedOnRoutes: ['R.Fleet'],
      items: [],
    };
    asPath = '/dashboard';
    const view = mount(config);
    fireEvent.click(screen.getByRole('button', { name: 'Collapse menu' }));
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
    asPath = '/admin';
    view.rerender(ui(config));
    expect(
      screen.getByRole('button', { name: 'Expand menu' }),
    ).toBeInTheDocument();
  });

  it('places the brand at the top and the account menu at the bottom, from configuration', () => {
    mount({ items: [] });
    expect(screen.getAllByText('Acme Logistics')).toHaveLength(2);
    expect(
      screen.getByRole('button', { name: 'Account menu' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Dispatcher')).toBeInTheDocument();
  });

  it('shows only the logo and avatar when collapsed, and still offers the menu', () => {
    mount({ collapsedByDefault: true, items: [] });
    expect(screen.getAllByText('Acme Logistics')).toHaveLength(1);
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

describe('Sidebar on mobile (top bar and drawer)', () => {
  const items = [
    { key: 'dashboard', position: 0, target: 'R.Dash' },
    { key: 'fleet', position: 1, target: 'R.Fleet' },
  ];
  const open = () => {
    mount({ items }, ['authenticated'], {
      items: [
        {
          key: 'profile',
          position: 0,
          action: { type: 'event', name: 'profile:open' },
        },
        {
          key: 'logout',
          position: 1,
          emphasis: true,
          action: { type: 'logout' },
        },
      ],
    });
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    return screen.getByRole('dialog', { name: 'Main menu' });
  };

  it('shows a hamburger in the top bar and keeps the drawer closed until it is used', () => {
    mount({ items });
    expect(
      screen.getByRole('button', { name: 'Open menu' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens a drawer with the user at the top, then the navigation, then the account items', () => {
    const drawer = open();
    const text = drawer.textContent ?? '';
    expect(text.indexOf('Dispatcher')).toBeLessThan(text.indexOf('Dashboard'));
    expect(text.indexOf('Fleet')).toBeLessThan(text.indexOf('My Profile'));
    expect(text.indexOf('My Profile')).toBeLessThan(text.indexOf('Logout'));
    expect(
      within(drawer).getByRole('button', { name: 'Logout' }),
    ).toBeInTheDocument();
  });

  it('closes the drawer after choosing a page, and goes there client-side', async () => {
    const drawer = open();
    fireEvent.click(within(drawer).getByRole('link', { name: 'Dashboard' }));
    expect(push).toHaveBeenCalledWith('/dashboard');
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
  });

  it('runs an account item action and closes the drawer', async () => {
    const seen = jest.fn();
    const off = subscribe('profile:open', seen);
    const drawer = open();
    fireEvent.click(within(drawer).getByRole('link', { name: 'My Profile' }));
    off();
    expect(seen).toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
  });

  it('closes from the close button in the drawer', async () => {
    const drawer = open();
    fireEvent.click(within(drawer).getByRole('button', { name: 'Close menu' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
  });
});
