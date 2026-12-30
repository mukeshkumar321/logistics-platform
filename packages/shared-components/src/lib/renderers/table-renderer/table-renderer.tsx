import { Table } from '../../base';
import { formatField, labelFor } from '../common';
import type { TableConfiguration, Translations } from '../common';

export type TableRendererProps<Row extends Record<string, unknown>> = {
  configuration: TableConfiguration;
  data: Row[];
  translations?: Translations;
  onRowClick?: (row: Row) => void;
};

/** Config-driven table: columns, formatting and status colours all come from `configuration`. */
export function TableRenderer<Row extends Record<string, unknown>>({
  configuration,
  data,
  translations,
  onRowClick,
}: TableRendererProps<Row>) {
  const fields = configuration.columns;
  const columns = fields.map((f) => ({
    key: f.field,
    header: labelFor(f, translations),
    align: f.align ?? (f.type === 'currency' || f.type === 'number' ? ('right' as const) : undefined),
  }));

  return (
    <Table
      columns={columns}
      rows={data}
      getRowKey={(row, i) => String(row[configuration.rowKey ?? fields[0].field] ?? i)}
      renderCell={(row, col) => formatField(fields.find((f) => f.field === col.key)!, row)}
      onRowClick={onRowClick}
      emptyMessage={configuration.emptyMessage}
    />
  );
}
