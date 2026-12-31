import type { StatusColor } from '../../theme';

export type FieldType =
  'string' | 'number' | 'currency' | 'date' | 'dateTime' | 'boolean' | 'status';

export type FieldConfig = {
  field: string;
  type?: FieldType;
  header?: string;
  currency?: string;
  statusMap?: Record<string, StatusColor>;
  align?: 'left' | 'right' | 'center';
};

export type Translations = Record<string, string>;

export type TableConfiguration = {
  columns: FieldConfig[];
  emptyMessage?: string;
  rowKey?: string;
};
export type CardConfiguration = { title?: string; fields: FieldConfig[] };
