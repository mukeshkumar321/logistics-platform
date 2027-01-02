import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { Card } from './card';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n');

describe('Card', () => {
  it('has no hover effect by default', () => {
    render(<Card>static</Card>);
    expect(css()).not.toMatch(/translateY/);
  });

  it('lifts on hover by the configured distance, with a shadow', () => {
    render(
      <ThemeProvider tokens={{ layout: { cardHoverLift: '0.25rem' } }}>
        <Card hover>feature</Card>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/:hover[^}]*transform: translateY\(-0\.25rem\)/);
    expect(css()).toMatch(/:hover[^}]*box-shadow/);
  });

  it('turns the movement off for users who prefer reduced motion', () => {
    render(<Card hover>feature</Card>);
    expect(css()).toMatch(/prefers-reduced-motion: reduce[^]*transform: none/);
  });
});
