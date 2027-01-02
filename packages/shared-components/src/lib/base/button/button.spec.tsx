import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { Button } from './button';

// Emotion inserts rules into the CSSOM, so read them from the sheets.
const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((rule) => rule.cssText)
    .join('\n');

describe('Button', () => {
  it('takes small and large button sizes from the theme tokens, not MUI defaults', () => {
    render(
      <ThemeProvider
        tokens={{
          typography: {
            scale: {
              buttonSmall: { min: 0.7, max: 0.7 },
              buttonLarge: {
                min: 1.3,
                max: 1.3,
                weight: 'bold',
                lineHeight: 2,
              },
            },
          },
        }}
      >
        <Button size="small">S</Button>
        <Button size="large">L</Button>
      </ThemeProvider>,
    );
    expect(css()).toMatch(/font-size: 0\.7rem/);
    expect(css()).toMatch(/font-size: 1\.3rem/);
    // weight and line height of the size come from the tokens too
    expect(css()).toMatch(
      /font-size: 1\.3rem;\s*font-weight: 700;\s*line-height: 2/,
    );
  });
});
