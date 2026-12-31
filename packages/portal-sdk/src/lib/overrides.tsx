import { createContext, useContext, useMemo, type ReactNode } from 'react';

/** Runtime overrides loaded from the config backend (MongoDB, seeded from config-product). */
export type ConfigOverrides = {
  locale?: string;
  /** componentId -> { key: string } */
  translations?: Record<string, Record<string, string>>;
  /** configurationId -> partial configuration value (deep-merged over the bundled one) */
  configurations?: Record<string, unknown>;
};
export type TranslationOverrides = NonNullable<ConfigOverrides['translations']>;

const OverridesContext = createContext<ConfigOverrides>({});

export const ConfigOverridesProvider = ({ overrides, children }: { overrides?: ConfigOverrides; children: ReactNode }) => (
  <OverridesContext.Provider value={overrides ?? {}}>{children}</OverridesContext.Provider>
);

const isPlainObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Objects merge key by key, everything else (arrays, strings, numbers) is replaced by the override. */
export const deepMerge = <T,>(base: T, override: unknown): T => {
  if (!isPlainObject(base) || !isPlainObject(override)) return (override === undefined ? base : override) as T;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(override)) out[k] = k in base ? deepMerge(base[k], v) : v;
  return out as T;
};

/**
 * Strings for one component. Precedence (last wins):
 *   bundled `<name>.translations.json` < bundled `<name>.translations.<locale>.json` < config backend override.
 */
export const useTranslations = (
  componentId: string,
  bundled: Record<string, string>,
  locales?: Record<string, Record<string, string>>,
): Record<string, string> => {
  const { locale = 'en', translations } = useContext(OverridesContext);
  const override = translations?.[componentId];
  return useMemo(() => ({ ...bundled, ...locales?.[locale], ...override }), [bundled, locales, locale, override]);
};

/** A component's configuration value: the bundled one with the config backend's override deep-merged over it. */
export const useConfiguration = <T,>(configurationId: string, bundled: T): T => {
  const override = useContext(OverridesContext).configurations?.[configurationId];
  return useMemo(() => deepMerge(bundled, override), [bundled, override]);
};

/** Active locale (`NEXT_PUBLIC_LOCALE`, default `en`) for formatting dates and numbers with `Intl`. */
export const useLocale = (): string => useContext(OverridesContext).locale ?? 'en';
