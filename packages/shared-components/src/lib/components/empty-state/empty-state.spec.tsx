import { render, screen } from '@testing-library/react';
import { Button } from '../../base';
import { createPortalTheme, ThemeProvider } from '../../theme';
import { EmptyState } from './empty-state';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((rule) => rule.cssText)
    .join('\n');

describe('EmptyState', () => {
  it('shows title, description, icon and an action', () => {
    const { container } = render(
      <EmptyState
        title="Nothing here"
        description="Add something"
        icon={{ type: 'svg', name: 'inbox' }}
        action={<Button>Add</Button>}
      />,
    );
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
    expect(screen.getByText('Add something')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('falls back to the icon when the illustration name is unknown', () => {
    const { container } = render(
      <EmptyState
        title="Nothing"
        icon={{ type: 'svg', name: 'inbox' }}
        illustration={{ name: 'nope' as never }}
      />,
    );
    expect(container.querySelector('svg[viewBox="0 0 240 160"]')).toBeNull();
    expect(
      container.querySelector('svg[viewBox="0 0 24 24"]'),
    ).toBeInTheDocument();
  });

  it("marks the icon badge as an error for the error type only; the theme owns the colour", () => {
    const error = createPortalTheme().palette.error.main;
    const { container, rerender } = render(
      <ThemeProvider>
        <EmptyState title="Nothing" icon={{ type: 'svg', name: 'inbox' }} />
      </ThemeProvider>,
    );
    expect(container.querySelector('.PortalIconBadge-error')).toBeNull();
    rerender(
      <ThemeProvider>
        <EmptyState
          type="error"
          title="Failed"
          icon={{ type: 'svg', name: 'triangle-alert' }}
        />
      </ThemeProvider>,
    );
    expect(container.querySelector('.PortalIconBadge-error')).not.toBeNull();
    expect(css().toLowerCase()).toContain(`color: ${error}`);
  });
});
