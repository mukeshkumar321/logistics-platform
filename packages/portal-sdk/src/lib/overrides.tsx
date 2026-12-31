import { createContext, useContext, type ReactNode } from 'react';
import type { SegmentsType } from './router';

export type ConfigOverrides = {
  locale?: string;
  routes?: SegmentsType;
  translations?: Record<string, Record<string, string>>;
  configurations?: Record<string, unknown>;
};
export type TranslationOverrides = NonNullable<ConfigOverrides['translations']>;

export const OverridesContext = createContext<ConfigOverrides>({});

export const ConfigOverridesProvider = ({
  overrides,
  children,
}: {
  overrides?: ConfigOverrides;
  children: ReactNode;
}) => (
  <OverridesContext.Provider value={overrides ?? {}}>
    {children}
  </OverridesContext.Provider>
);

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export const deepMerge = <T,>(base: T, override: unknown): T => {
  if (!isPlainObject(base) || !isPlainObject(override))
    return (override === undefined ? base : override) as T;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(override))
    out[k] = k in base ? deepMerge(base[k], v) : v;
  return out as T;
};

export const useLocale = (): string =>
  useContext(OverridesContext).locale ?? 'en';
