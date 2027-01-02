import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { IconButton } from '../icon-button';
import { Surface } from './surface';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((rule) => rule.cssText)
    .join('\n');

describe('motion and touch targets', () => {
  it('turns the width transition off for users who prefer reduced motion', () => {
    render(
      <ThemeProvider tokens={{ motion: { duration: '321ms' } }}>
        <Surface width="10rem">x</Surface>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/transition: width 321ms/);
    expect(css()).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[^]*transition: none/,
    );
  });

  it('gives icon buttons the configured minimum tap area', () => {
    render(
      <ThemeProvider tokens={{ layout: { touchTarget: '3.25rem' } }}>
        <IconButton
          icon={{ type: 'svg', name: 'bell' }}
          label="Alerts"
          onClick={() => undefined}
        />
      </ThemeProvider>,
    );
    expect(css()).toMatch(/min-width: 3\.25rem/);
    expect(css()).toMatch(/min-height: 3\.25rem/);
  });
});
