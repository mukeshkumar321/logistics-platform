import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { NavLink } from './nav-link';

const renderLink = (props: Partial<Parameters<typeof NavLink>[0]> = {}) =>
  render(
    <ThemeProvider>
      <NavLink label="Claims" href="/claims" {...props} />
    </ThemeProvider>,
  );

describe('NavLink', () => {
  it('renders an accessible link', () => {
    renderLink();
    const link = screen.getByRole('link', { name: 'Claims' });
    expect(link).toHaveAttribute('href', '/claims');
    expect(link).not.toHaveAttribute('aria-current');
  });

  it('marks the active link as the current page', () => {
    renderLink({ active: true });
    expect(screen.getByRole('link', { name: 'Claims' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('does not navigate when disabled', () => {
    const onNavigate = jest.fn();
    renderLink({ disabled: true, onNavigate });
    const link = screen.getByLabelText('Claims');
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(link);
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it('navigates on a plain click and leaves modified clicks alone', () => {
    const onNavigate = jest.fn();
    renderLink({ onNavigate });
    const link = screen.getByRole('link', { name: 'Claims' });
    fireEvent.click(link, { ctrlKey: true });
    expect(onNavigate).not.toHaveBeenCalled();
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it('keeps styling props off the DOM', () => {
    renderLink({ active: true, collapsed: true, collapseOnSmall: true });
    const link = screen.getByRole('link', { name: 'Claims' });
    for (const name of [
      'active',
      'collapsed',
      'collapseonsmall',
      'isdisabled',
      'opacitytokens',
    ])
      expect(link).not.toHaveAttribute(name);
  });

  it('hides the label when collapsed', () => {
    renderLink({ collapsed: true });
    expect(screen.getByText('Claims')).not.toBeVisible();
  });
});
