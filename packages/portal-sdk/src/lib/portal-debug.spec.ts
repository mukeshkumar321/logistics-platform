import { renderHook } from '@testing-library/react';
import { buildPageProps, usePortalDebug } from './portal-debug';
import type { ComponentRegistry } from './component-scope';
import type { Layouts } from './config';
import type { ConfigOverrides } from './overrides';
import type { ComponentExportModel } from './module';
import type { SegmentsType } from './router';

jest.mock('next/router', () => ({ useRouter: () => ({ query: { q: '1' } }) }));

const fleet: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'T.Fleet.Component',
  defaults: {
    configuration: {
      type: 'CONFIGURATION',
      id: 'T.Fleet.Configuration',
      value: { color: 'blue', nested: { a: 1 } },
    },
    datasource: {
      type: 'DATASOURCE',
      id: 'T.Fleet.Datasource',
      value: async () => null,
    },
    translation: {
      type: 'TRANSLATION',
      id: 'T.Fleet.Translations',
      value: { fallback: { title: 'Fleet' }, 'de-de': { title: 'Flotte' } },
    },
  },
};
const registry: ComponentRegistry = {
  components: { [fleet.id]: fleet },
  configurations: {
    'T.Fleet.Configuration': { color: 'blue', nested: { a: 1 } },
  },
  datasources: {},
};
const routes: SegmentsType = {
  root: {
    id: 'root',
    path: '',
    name: 'root',
    type: 'RowLayout',
    isActive: true,
    props: {},
    children: ['R.Fleet'],
  },
  'R.Fleet': {
    id: 'R.Fleet',
    path: '/fleet',
    name: 'Fleet',
    type: 'RowLayout',
    isActive: true,
    props: {},
  },
};
const layouts: Layouts = {
  shell: { elements: [{ id: 'body', type: 'Layout', configuration: 'body' }] },
  body: { elements: [{ id: 'outlet', type: 'Outlet' }] },
  page: {
    elements: [
      { id: 'T.Fleet.Layout', type: fleet.id },
      {
        id: 'T.Fleet.Other',
        type: fleet.id,
        configuration: 'T.Other.Configuration',
      },
    ],
  },
};
const config: ConfigOverrides = {
  locale: 'de-de',
  configurations: { 'T.Fleet.Configuration': { color: 'red' } },
  translations: { 'T.Fleet.Translations': { title: 'Flotte!' } },
};
const route = { id: 'R.Fleet', path: '/fleet' };
const input = {
  config,
  layouts,
  registry,
  route,
  routes,
  pageLayoutKey: 'page',
  shellLayoutKey: 'shell',
  pathname: '/fleet',
};

describe('buildPageProps (what the console prints)', () => {
  const props = buildPageProps({ ...input, query: { q: '1' } });

  it('describes the router like code-life: route, pathname, query and all route ids', () => {
    expect(props.router).toEqual({
      route,
      params: {},
      routes: ['root', 'R.Fleet'],
      pathname: '/fleet',
      query: { q: '1' },
    });
  });

  it('lists every component placed on the page by layout element id with its configuration, datasource and translation ids', () => {
    expect(props.dependencies['T.Fleet.Layout']).toEqual({
      type: 'Component',
      id: 'T.Fleet.Layout',
      component: fleet.id,
      configuration: 'T.Fleet.Configuration',
      datasource: 'T.Fleet.Datasource',
      translation: 'T.Fleet.Translations',
    });
    expect(props.dependencies['T.Fleet.Other'].configuration).toBe(
      'T.Other.Configuration',
    );
    expect(Object.keys(props.dependencies)).toEqual([
      'T.Fleet.Layout',
      'T.Fleet.Other',
    ]);
  });

  it('prints the routes and the layouts used on the page (shell, nested and page) as their own keys', () => {
    expect(props.routes).toBe(routes);
    expect(Object.keys(props.layouts)).toEqual(['shell', 'body', 'page']);
    expect(props.layouts.page).toBe(layouts.page);
  });

  it('prints the resolved configuration of the components (default merged with the backend override)', () => {
    expect(props.configuration['T.Fleet.Configuration']).toEqual({
      color: 'red',
      nested: { a: 1 },
    });
    expect(Object.keys(props.configuration)).toEqual([
      'T.Fleet.Configuration',
      'T.Other.Configuration',
    ]);
  });

  it('groups translations like code-life: fallback, one entry per locale, plus the backend overrides', () => {
    expect(props.translations).toEqual({
      fallback: { 'T.Fleet.Translations': { title: 'Fleet' } },
      'de-de': { 'T.Fleet.Translations': { title: 'Flotte' } },
      overrides: { 'T.Fleet.Translations': { title: 'Flotte!' } },
    });
    expect(props.locale).toBe('de-de');
  });
});

describe('usePortalDebug', () => {
  let log: jest.SpyInstance;
  beforeEach(() => {
    delete window.__PORTAL__;
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });
  afterEach(() => jest.restoreAllMocks());

  it('prints PAGE PROPS and exposes them on window.__PORTAL__ outside production', () => {
    renderHook(() => usePortalDebug(input));
    expect(window.__PORTAL__?.router.pathname).toBe('/fleet');
    expect(log).toHaveBeenCalledWith(
      '%cPAGE PROPS',
      expect.any(String),
      window.__PORTAL__,
    );
  });

  it('does nothing in production', () => {
    const env = process.env as Record<string, string | undefined>;
    const previous = env.NODE_ENV;
    env.NODE_ENV = 'production';
    renderHook(() => usePortalDebug(input));
    env.NODE_ENV = previous;
    expect(window.__PORTAL__).toBeUndefined();
    expect(log).not.toHaveBeenCalled();
  });
});
