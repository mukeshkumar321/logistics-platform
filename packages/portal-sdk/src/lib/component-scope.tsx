import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { LayoutElement } from './config';
import type { ComponentExportModel, DatasourceFn } from './module';
import { OverridesContext, deepMerge } from './overrides';
import { UnknownComponentMessage } from './portal-ui';

export type ComponentRegistry = {
  components: Record<string, ComponentExportModel>;
  configurations: Record<string, unknown>;
  datasources: Record<string, DatasourceFn>;
};

export const RegistryContext = createContext<ComponentRegistry>({ components: {}, configurations: {}, datasources: {} });

type Scope = { id: string; model?: ComponentExportModel; element?: LayoutElement };
const ScopeContext = createContext<Scope | null>(null);

export const useScope = (): Scope => {
  const scope = useContext(ScopeContext);
  if (!scope) throw new Error('This hook must be used inside a component rendered by the portal runtime (layout element or <Slot>).');
  return scope;
};

export function Slot({ element }: { element: LayoutElement }) {
  const { components } = useContext(RegistryContext);
  const model = components[element.type];
  const Component = model?.component;
  const scope = useMemo<Scope>(() => ({ id: element.type, model, element }), [element, model]);
  if (!Component) return <UnknownComponentMessage type={element.type} />;
  return (
    <ScopeContext.Provider value={scope}>
      <Component />
    </ScopeContext.Provider>
  );
}

export const ScopeProvider = ({ value, children }: { value: Scope; children: ReactNode }) => (
  <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>
);

export const useTranslations = (): Record<string, string> => {
  const { id, model } = useScope();
  const { locale = 'en', translations } = useContext(OverridesContext);
  const bundled = model?.defaults?.translations;
  const override = translations?.[id];
  return useMemo(() => ({ ...bundled?.value, ...bundled?.locales?.[locale], ...override }), [bundled, locale, override]);
};

export const useConfiguration = <T,>(): T => {
  const { model, element } = useScope();
  const registry = useContext(RegistryContext);
  const { configurations } = useContext(OverridesContext);
  const configurationId = element?.configuration ?? model?.defaults?.configuration?.id;
  const bundled = configurationId ? (registry.configurations[configurationId] ?? model?.defaults?.configuration?.value ?? {}) : {};
  const override = configurationId ? configurations?.[configurationId] : undefined;
  return useMemo(() => deepMerge(bundled, override) as T, [bundled, override]);
};

export const useDatasource = (): { id?: string; fn?: DatasourceFn } => {
  const { model, element } = useScope();
  const { datasources } = useContext(RegistryContext);
  const id = element?.datasource ?? model?.defaults?.datasource?.id;
  return { id, fn: id ? datasources[id] : undefined };
};
