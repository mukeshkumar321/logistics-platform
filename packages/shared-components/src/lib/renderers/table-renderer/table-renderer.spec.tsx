import { render, screen } from '@testing-library/react';
import { TableRenderer } from './table-renderer';

describe('TableRenderer', () => {
  it('renders rows with the configured columns', () => {
    render(
      <TableRenderer
        configuration={{ columns: [{ field: 'name' }] }}
        data={[{ name: 'Truck 1' }]}
      />,
    );
    expect(screen.getByText('Truck 1')).toBeInTheDocument();
  });

  it('does not crash when columns is empty', () => {
    expect(() =>
      render(
        <TableRenderer
          configuration={{ columns: [], emptyMessage: 'Nothing' }}
          data={[{ id: 1 }]}
        />,
      ),
    ).not.toThrow();
  });
});
