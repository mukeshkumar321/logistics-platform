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

export const RegistryContext = createContext<ComponentRegistry>({
  components: {},
  configurations: {},
  datasources: {},
});

type Scope = {
  id: string;
  model?: ComponentExportModel;
  element?: LayoutElement;
};
const ScopeContext = createContext<Scope | null>(null);

export const useScope = (id: string): Scope => {
  const scope = useContext(ScopeContext);
  if (!scope)
    throw new Error(
      'This hook must be used inside a component rendered by the portal runtime (layout element or <Slot>).',
    );
  if (scope.element?.id !== id)
    throw new Error(
      `Hook called with id "${id}" but the component being rendered is "${scope.element?.id}". Pass the \`id\` prop the runtime gives your component.`,
    );
  return scope;
};

export function Slot({ element }: { element: LayoutElement }) {
  const { components } = useContext(RegistryContext);
  const model = components[element.type];
  const Component = model?.component;
  const scope = useMemo<Scope>(
    () => ({ id: element.type, model, element }),
    [element, model],
  );
  if (!Component) return <UnknownComponentMessage type={element.type} />;
  return (
    <ScopeContext.Provider value={scope}>
      <Component id={element.id} />
    </ScopeContext.Provider>
  );
}

export const ScopeProvider = ({
  value,
  children,
}: {
  value: Scope;
  children: ReactNode;
}) => <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>;

export const useTranslations = (id: string): Record<string, string> => {
  const { id: componentId, model } = useScope(id);
  const { locale = 'en', translations } = useContext(OverridesContext);
  const bundled = model?.defaults?.translation?.value;
  const translationId = model?.defaults?.translation?.id;
  const override =
    (translationId ? translations?.[translationId] : undefined) ??
    translations?.[componentId];
  return useMemo(
    () => ({ ...bundled?.fallback, ...bundled?.[locale], ...override }),
    [bundled, locale, override],
  );
};

export const useConfiguration = <T,>(id: string): { configuration: T } => {
  const { model, element } = useScope(id);
  const registry = useContext(RegistryContext);
  const { configurations } = useContext(OverridesContext);
  const configurationId =
    element?.configuration ?? model?.defaults?.configuration?.id;
  const bundled = configurationId
    ? (registry.configurations[configurationId] ??
      model?.defaults?.configuration?.value ??
      {})
    : {};
  const override = configurationId
    ? configurations?.[configurationId]
    : undefined;
  return useMemo(
    () => ({ configuration: deepMerge(bundled, override) as T }),
    [bundled, override],
  );
};

export const useDatasource = (
  id: string,
): { id?: string; fn?: DatasourceFn } => {
  const { model, element } = useScope(id);
  const { datasources } = useContext(RegistryContext);
  const datasourceId = element?.datasource ?? model?.defaults?.datasource?.id;
  return {
    id: datasourceId,
    fn: datasourceId ? datasources[datasourceId] : undefined,
  };
};
