import type { ReactNode } from 'react';
import { renderHook } from '@testing-library/react';
import { LOGOUT_EVENT, useActionRunner } from './actions';
import { subscribe } from './events';
import { ConfigOverridesProvider } from './overrides';
import type { SegmentsType } from './router';

const push = jest.fn();
jest.mock('next/router', () => ({ useRouter: () => ({ push, asPath: '/' }) }));

const routes: SegmentsType = {
  root: {
    id: 'root',
    path: '',
    name: 'root',
    type: 'RowLayout',
    isActive: true,
    props: {},
    children: ['R.Login'],
  },
  'R.Login': {
    id: 'R.Login',
    path: '/login',
    name: 'Login',
    type: 'RowLayout',
    isActive: true,
    props: {},
  },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <ConfigOverridesProvider overrides={{ routes }}>
    {children}
  </ConfigOverridesProvider>
);
const runner = () =>
  renderHook(() => useActionRunner(), { wrapper }).result.current;

beforeEach(() => push.mockReset());

describe('useActionRunner', () => {
  it('navigates to the path of a route id', () => {
    runner()({ type: 'navigate', target: 'R.Login' });
    expect(push).toHaveBeenCalledWith('/login');
  });

  it('ignores a navigate target that is not a route (and warns)', () => {
    const warn = jest
      .spyOn(console, 'warn')
      .mockImplementation(() => undefined);
    runner()({ type: 'navigate', target: 'R.Missing' });
    expect(push).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('publishes an event with its payload', () => {
    const seen = jest.fn();
    const off = subscribe('notifications:open', seen);
    runner()({ type: 'event', name: 'notifications:open', payload: { id: 7 } });
    off();
    expect(seen).toHaveBeenCalledWith({ id: 7 });
  });

  it('opens an external link in a new tab without leaking the opener', () => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    runner()({ type: 'external', url: 'https://example.com' });
    expect(open).toHaveBeenCalledWith(
      'https://example.com',
      '_blank',
      'noopener,noreferrer',
    );
    open.mockRestore();
  });

  it('logout publishes auth:logout and then goes to the redirect route', () => {
    const seen = jest.fn();
    const off = subscribe(LOGOUT_EVENT, seen);
    runner()({ type: 'logout', redirectTo: 'R.Login' });
    off();
    expect(seen).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith('/login');
  });
});
