import { useEffect } from 'react';
import { useRouter } from 'next/router';
import type { ComponentRegistry } from './component-scope';
import type { LayoutElement, Layouts } from './config';
import { deepMerge, type ConfigOverrides } from './overrides';
import type { SegmentsType } from './router';

type Strings = Record<string, string>;

export type PageProps = {
  router: {
    route?: {
      id: string;
      path: string;
      name?: string;
      props?: Record<string, unknown>;
    };
    params: Record<string, string>;
    routes: string[];
    pathname: string;
    query: Record<string, unknown>;
  };
  dependencies: Record<
    string,
    {
      type: 'Component';
      id: string;
      component: string;
      configuration?: string;
      datasource?: string;
      translation?: string;
    }
  >;
  routes: SegmentsType;
  layouts: Layouts;
  configuration: Record<string, unknown>;
  translations: Record<string, Record<string, Strings>>;
  locale: string;
  permissions: string[];
  unauthorized: boolean;
};

declare global {
  interface Window {
    __PORTAL__?: PageProps;
  }
}

type Input = {
  config: ConfigOverrides;
  layouts: Layouts;
  registry: ComponentRegistry;
  route?: PageProps['router']['route'];
  routes: SegmentsType;
  pageLayoutKey?: string;
  shellLayoutKey?: string;
  pathname: string;
};

const isNested = (element: LayoutElement) =>
  element.type === 'Layout' || element.type === 'RowLayout';

const collectComponents = (
  layouts: Layouts,
  key: string | undefined,
  depth = 0,
): LayoutElement[] => {
  const layout = key ? layouts[key] : undefined;
  if (!layout || depth > 5) return [];
  return (layout.elements ?? []).flatMap((element) =>
    isNested(element)
      ? collectComponents(layouts, element.configuration, depth + 1)
      : element.type === 'Outlet'
        ? []
        : [element],
  );
};

const collectLayouts = (
  layouts: Layouts,
  keys: (string | undefined)[],
  found: Layouts = {},
  depth = 0,
): Layouts => {
  for (const key of keys) {
    const layout = key ? layouts[key] : undefined;
    if (!key || !layout || found[key] || depth > 5) continue;
    found[key] = layout;
    collectLayouts(
      layouts,
      (layout.elements ?? [])
        .filter(isNested)
        .map((element) => element.configuration),
      found,
      depth + 1,
    );
  }
  return found;
};

export const buildPageProps = ({
  config,
  layouts,
  registry,
  route,
  routes,
  pageLayoutKey,
  shellLayoutKey,
  pathname,
  query,
}: Input & { query: Record<string, unknown> }): PageProps => {
  const locale = config.locale ?? 'en';
  const overrides = config.configurations ?? {};
  const translationOverrides = config.translations ?? {};
  const elements = [
    ...collectComponents(layouts, shellLayoutKey),
    ...collectComponents(layouts, pageLayoutKey),
  ];

  const dependencies: PageProps['dependencies'] = {};
  const configuration: Record<string, unknown> = {};
  const translations: PageProps['translations'] = {
    fallback: {},
    overrides: {},
  };

  const usedLayouts = collectLayouts(layouts, [shellLayoutKey, pageLayoutKey]);

  for (const element of elements) {
    const model = registry.components[element.type];
    const configurationId =
      element.configuration ?? model?.defaults?.configuration?.id;
    const datasourceId = element.datasource ?? model?.defaults?.datasource?.id;
    const translation = model?.defaults?.translation;
    dependencies[element.id] = {
      type: 'Component',
      id: element.id,
      component: element.type,
      configuration: configurationId,
      datasource: datasourceId,
      translation: translation?.id,
    };
    if (configurationId) {
      configuration[configurationId] = deepMerge(
        registry.configurations[configurationId] ??
          model?.defaults?.configuration?.value ??
          {},
        overrides[configurationId],
      );
    }
    if (translation) {
      const { fallback, ...locales } = translation.value;
      translations.fallback[translation.id] = fallback;
      for (const [code, strings] of Object.entries(locales))
        (translations[code] ??= {})[translation.id] = strings;
      if (translationOverrides[translation.id])
        translations.overrides[translation.id] =
          translationOverrides[translation.id];
    }
  }

  return {
    router: { route, params: {}, routes: Object.keys(routes), pathname, query },
    routes,
    layouts: usedLayouts,
    dependencies,
    configuration,
    translations,
    locale,
    permissions: ['authenticated'],
    unauthorized: false,
  };
};

export const usePortalDebug = (input: Input): void => {
  const { query } = useRouter();
  const {
    config,
    layouts,
    registry,
    route,
    routes,
    pageLayoutKey,
    shellLayoutKey,
    pathname,
  } = input;
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    const props = buildPageProps({
      config,
      layouts,
      registry,
      route,
      routes,
      pageLayoutKey,
      shellLayoutKey,
      pathname,
      query,
    });
    window.__PORTAL__ = props;
    // eslint-disable-next-line no-console
    console.log('%cPAGE PROPS', 'font-weight:bold;color:#7c3aed', props);
  }, [
    config,
    layouts,
    registry,
    route,
    routes,
    pageLayoutKey,
    shellLayoutKey,
    pathname,
    query,
  ]);
};
