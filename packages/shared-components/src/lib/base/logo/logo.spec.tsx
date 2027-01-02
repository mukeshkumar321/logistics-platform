import { render, screen } from '@testing-library/react';
import { ThemeProvider, createPortalTheme, mergeTokens } from '../../theme';
import { Logo } from './logo';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n')
    .toLowerCase();

describe('Logo', () => {
  it('shows a tenant image when there is a src', () => {
    render(<Logo src="/tenant.svg" icon="package" alt="Acme" />);
    expect(screen.getByAltText('Acme')).toHaveAttribute('src', '/tenant.svg');
  });

  it("draws the icon mark in the theme's primary colour without an image", () => {
    const { container } = render(
      <ThemeProvider tokens={{ brand: 'forest' }}>
        <Logo icon="package" alt="Acme" />
      </ThemeProvider>,
    );
    expect(screen.getByRole('img', { name: 'Acme' })).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    const { primary } = createPortalTheme(
      mergeTokens({ brand: 'forest' }),
    ).palette;
    expect(css()).toContain(primary.main.toLowerCase());
  });

  it('draws nothing for an unknown icon name and no image', () => {
    const { container } = render(<Logo icon={'nope' as never} alt="Acme" />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Logo with an empty alt', () => {
  it('is hidden from assistive technology', () => {
    const { container } = render(<Logo icon="package" alt="" />);
    expect(container.querySelector('[role="img"]')).toBeNull();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });
});
