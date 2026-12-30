import type { ReactNode } from 'react';
import { StatusBadge } from '../../components';
import type { FieldConfig, Translations } from './types';

export const labelFor = (f: FieldConfig, t: Translations = {}) => t[f.field] ?? f.header ?? f.field;

/** Renders one field value according to its `type`. Shared by TableRenderer and CardRenderer. */
export function formatField(f: FieldConfig, record: Record<string, unknown>): ReactNode {
  const value = record[f.field];
  if (value === null || value === undefined || value === '') return '—';

  switch (f.type) {
    case 'number':
      return new Intl.NumberFormat().format(Number(value));
    case 'currency':
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: f.currency ?? 'USD' }).format(Number(value));
    case 'date':
      return new Date(String(value)).toLocaleDateString();
    case 'dateTime':
      return new Date(String(value)).toLocaleString();
    case 'boolean':
      return value ? 'Yes' : 'No';
    case 'status':
      return <StatusBadge label={String(value)} color={f.statusMap?.[String(value)]} />;
    default:
      return String(value);
  }
}
