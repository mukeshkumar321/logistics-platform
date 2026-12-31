import type { ReactNode } from 'react';

export type TableColumn = {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
};

export type TableProps<Row> = {
  columns: TableColumn[];
  rows: Row[];
  getRowKey: (row: Row, index: number) => string;
  renderCell: (row: Row, column: TableColumn) => ReactNode;
  onRowClick?: (row: Row) => void;
  emptyMessage?: string;
};
