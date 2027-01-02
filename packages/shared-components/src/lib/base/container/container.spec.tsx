import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { Container } from './container';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n');

describe('Container', () => {
  it('stacks below md and stretches the children while stacked', () => {
    render(
      <ThemeProvider>
        <Container direction="row" stackBelow="md" align="start">
          <span>field</span>
          <span>button</span>
        </Container>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/flex-direction: column/);
    expect(css()).toMatch(/align-items: stretch/);
    // from md up the requested alignment applies again
    expect(css()).toMatch(
      /@media \(min-width:900px\)[^]*?align-items: flex-start/,
    );
  });

  it('keeps the requested alignment when it does not stack', () => {
    render(
      <Container direction="row" align="center">
        <span>a</span>
      </Container>,
    );
    expect(css()).toMatch(/align-items: center/);
  });
});
