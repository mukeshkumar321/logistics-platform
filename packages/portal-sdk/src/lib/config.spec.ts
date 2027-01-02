import {
  clearConfigCache,
  loadPortalConfig,
  matchRoute,
  stripPrefix,
  type PortalConfig,
} from './config';
import type { SegmentsType } from './router';

const routes: SegmentsType = {
  root: {
    path: '',
    type: 'RowLayout',
    isActive: true,
    props: {},
    name: 'root',
    id: 'root',
    children: ['A.Home.Route', 'A.Fleet.Route'],
  },
  'A.Home.Route': {
    path: '/',
    type: 'RowLayout',
    isActive: true,
    props: { configuration: 'home' },
    name: 'Home',
    id: 'A.Home.Route',
  },
  'A.Fleet.Route': {
    path: '/fleet',
    type: 'RowLayout',
    isActive: true,
    props: { configuration: 'fleet' },
    name: 'Fleet',
    id: 'A.Fleet.Route',
  },
};
const fallback: PortalConfig = {
  routes,
  layouts: { home: { elements: [] }, fleet: { elements: [] } },
};

describe('matchRoute', () => {
  it('matches by path, ignoring trailing slash, query and hash', () => {
    expect(matchRoute(routes, '/fleet/?a=1#x')?.id).toBe('A.Fleet.Route');
    expect(matchRoute(routes, '/')?.id).toBe('A.Home.Route');
  });
  it('skips routes that are not active', () => {
    const inactive = {
      ...routes,
      'A.Fleet.Route': { ...routes['A.Fleet.Route'], isActive: false },
    };
    expect(matchRoute(inactive, '/fleet')).toBeUndefined();
    expect(matchRoute(inactive, '/')?.id).toBe('A.Home.Route');
  });
  it('returns undefined for unknown paths', () =>
    expect(matchRoute(routes, '/nope')).toBeUndefined());
});

describe('stripPrefix', () => {
  const env = { ...process.env };
  afterEach(() => {
    process.env = { ...env };
  });
  it('removes the prefix only when path based', () => {
    process.env.PATH_BASED = 'true';
    process.env.PATH_BASED_PREFIX = '/portal/ops';
    expect(stripPrefix('/portal/ops/fleet')).toBe('/fleet');
    expect(stripPrefix('/portal/ops')).toBe('/');
    process.env.PATH_BASED = 'false';
    expect(stripPrefix('/portal/ops/fleet')).toBe('/portal/ops/fleet');
  });
});

describe('loadPortalConfig', () => {
  const env = { ...process.env };
  const fetchMock = jest.fn();
  beforeEach(() => {
    global.fetch = fetchMock as unknown as typeof fetch;
    fetchMock.mockReset();
    process.env.NEXT_PUBLIC_BACKEND_URL = 'http://backend';
    process.env.CONFIG_SOURCE = 'api';
    process.env.NEXT_PUBLIC_LOCALE = 'de-de';
    clearConfigCache();
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  });
  afterEach(() => {
    process.env = { ...env };
    jest.restoreAllMocks();
  });

  it('uses the bundled config when the API source is off', async () => {
    process.env.CONFIG_SOURCE = '';
    const config = await loadPortalConfig('ops', fallback);
    expect(config.routes).toBe(routes);
    expect(config.locale).toBe('de-de');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('lets API entries override bundled ones key by key and asks for the locale', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        routes: {
          'A.Fleet.Route': { ...routes['A.Fleet.Route'], name: 'Vehicles' },
        },
        layouts: { fleet: { elements: [{ id: 'x', type: 'X' }] } },
        translations: { 'A.X.Component': { title: 'Hallo' } },
        configurations: { 'A.X.Configuration': { color: 'red' } },
      }),
    });
    const config = await loadPortalConfig('ops', fallback);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://backend/config/ops?locale=de-de',
      expect.objectContaining({ cache: 'no-store' }),
    );
    expect(config.routes['A.Fleet.Route'].name).toBe('Vehicles');
    expect(config.routes['A.Home.Route'].name).toBe('Home');
    expect(config.layouts.fleet.elements).toHaveLength(1);
    expect(config.layouts.home).toBe(fallback.layouts.home);
    expect(config.translations).toEqual({
      'A.X.Component': { title: 'Hallo' },
    });
    expect(config.configurations).toEqual({
      'A.X.Configuration': { color: 'red' },
    });
  });

  it.each([
    ['routes that are not objects', { routes: [], layouts: {} }],
    [
      'a route without a path',
      { routes: { 'A.X.Route': { type: 'RowLayout' } }, layouts: {} },
    ],
    [
      'layout elements that are not a list',
      { routes, layouts: { x: { elements: 1 } } },
    ],
    [
      'translations that are not an object',
      { routes, layouts: {}, translations: 'x' },
    ],
  ])('falls back to the bundled config on %s', async (_name, body) => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => body });
    const config = await loadPortalConfig('ops', fallback);
    expect(config.routes).toBe(routes);
    expect(config.layouts).toBe(fallback.layouts);
  });

  it.each([
    ['a network error', () => fetchMock.mockRejectedValue(new Error('down'))],
    [
      'an HTTP error',
      () => fetchMock.mockResolvedValue({ ok: false, status: 503 }),
    ],
    [
      'an unusable body',
      () => fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) }),
    ],
  ])('falls back to the bundled config on %s', async (_name, arrange) => {
    arrange();
    const config = await loadPortalConfig('ops', fallback);
    expect(config.routes).toBe(routes);
    expect(config.layouts).toBe(fallback.layouts);
  });

  describe('CACHE_TIME', () => {
    const ok = {
      ok: true,
      json: async () => ({ routes, layouts: fallback.layouts }),
    };
    it('reuses the API response within the TTL', async () => {
      process.env.CACHE_TIME = '60';
      fetchMock.mockResolvedValue(ok);
      await loadPortalConfig('ops', fallback);
      await loadPortalConfig('ops', fallback);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it('fetches every time when CACHE_TIME is unset', async () => {
      delete process.env.CACHE_TIME;
      fetchMock.mockResolvedValue(ok);
      await loadPortalConfig('ops', fallback);
      await loadPortalConfig('ops', fallback);
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    it('serves the stale API response when a refresh fails', async () => {
      process.env.CACHE_TIME = '60';
      const now = jest.spyOn(Date, 'now');
      now.mockReturnValue(1_000);
      fetchMock.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          routes: {
            'A.Fleet.Route': { ...routes['A.Fleet.Route'], name: 'Vehicles' },
          },
          layouts: {},
        }),
      });
      await loadPortalConfig('ops', fallback);
      now.mockReturnValue(1_000 + 61_000);
      fetchMock.mockRejectedValueOnce(new Error('down'));
      const config = await loadPortalConfig('ops', fallback);
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(config.routes['A.Fleet.Route'].name).toBe('Vehicles');
    });
    it('does not hit a dead API on every request after a failed refresh', async () => {
      process.env.CACHE_TIME = '60';
      const now = jest.spyOn(Date, 'now');
      now.mockReturnValue(1_000);
      fetchMock.mockResolvedValueOnce(ok);
      await loadPortalConfig('ops', fallback);
      now.mockReturnValue(1_000 + 61_000);
      fetchMock.mockRejectedValue(new Error('down'));
      await loadPortalConfig('ops', fallback);
      now.mockReturnValue(1_000 + 63_000);
      await loadPortalConfig('ops', fallback);
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    it('shares one fetch between concurrent requests', async () => {
      fetchMock.mockResolvedValue(ok);
      await Promise.all([
        loadPortalConfig('ops', fallback),
        loadPortalConfig('ops', fallback),
      ]);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
});
