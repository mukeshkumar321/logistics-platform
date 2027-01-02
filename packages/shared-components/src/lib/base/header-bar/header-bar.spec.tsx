import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { Section } from '../section';
import { HeaderBar } from './header-bar';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n');

describe('HeaderBar', () => {
  it('is a sticky banner with a bottom border and the themed minimum height', () => {
    render(
      <ThemeProvider tokens={{ layout: { headerHeight: '4.5rem' } }}>
        <HeaderBar>Logo</HeaderBar>
      </ThemeProvider>,
    );
    expect(screen.getByRole('banner')).toHaveTextContent('Logo');
    expect(css()).toMatch(/position: sticky/);
    expect(css()).toMatch(/top: 0/);
    expect(css()).toMatch(/min-height: 4\.5rem/);
    expect(css()).toMatch(/border-bottom: 1px solid/);
  });

  it('uses the same token as the scroll margin of anchored sections', () => {
    render(
      <ThemeProvider tokens={{ layout: { headerHeight: '5rem' } }}>
        <HeaderBar>Logo</HeaderBar>
        <Section id="features">Features</Section>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/min-height: 5rem/);
    expect(css()).toMatch(/scroll-margin-top: 5rem/);
  });
});
