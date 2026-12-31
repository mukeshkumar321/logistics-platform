export const kebabToPascal = (s: string) =>
  s
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

export const isDefined = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined;

export const groupBy = <T, K extends string>(
  items: T[],
  key: (item: T) => K,
): Record<K, T[]> =>
  items.reduce(
    (acc, item) => ((acc[key(item)] ??= []).push(item), acc),
    {} as Record<K, T[]>,
  );

export const interpolate = (
  template: string,
  values: Record<string, string | number>,
): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
