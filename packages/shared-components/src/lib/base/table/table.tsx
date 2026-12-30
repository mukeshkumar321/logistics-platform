import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import type { TableProps } from './table.types';

export function Table<Row>({ columns, rows, getRowKey, renderCell, onRowClick, emptyMessage }: TableProps<Row>) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <MuiTable size="small">
        <TableHead>
          <TableRow>
            {columns.map((c) => (
              <TableCell key={c.key} align={c.align} sx={{ fontWeight: 600 }}>
                {c.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
                {emptyMessage ?? 'No data'}
              </TableCell>
            </TableRow>
          )}
          {rows.map((row, i) => (
            <TableRow
              key={getRowKey(row, i)}
              hover={!!onRowClick}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              sx={onRowClick ? { cursor: 'pointer' } : undefined}
            >
              {columns.map((c) => (
                <TableCell key={c.key} align={c.align}>
                  {renderCell(row, c)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
}
