import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { AutoGrid } from './auto-grid';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n');

describe('AutoGrid', () => {
  it('never makes a column wider than the row, and lets few items fill it', () => {
    render(
      <AutoGrid minColumn="lg">
        <div>a</div>
      </AutoGrid>,
    );
    // min(100%, ...) keeps narrow screens from overflowing; auto-fit removes
    // empty tracks so 3 items share the whole row.
    expect(css()).toMatch(
      /repeat\(auto-fit, minmax\(min\(100%, 20rem\), 1fr\)\)/,
    );
  });

  it('takes the column width token from the theme', () => {
    render(
      <ThemeProvider tokens={{ layout: { gridColumn: { sm: '9rem' } } }}>
        <AutoGrid minColumn="sm">
          <div>a</div>
        </AutoGrid>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/min\(100%, 9rem\)/);
  });
});
