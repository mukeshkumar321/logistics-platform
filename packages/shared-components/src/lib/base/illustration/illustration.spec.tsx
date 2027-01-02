import { render, screen } from '@testing-library/react';
import { logger } from '@product/logger';
import { ThemeProvider } from '../../theme';
import { ILLUSTRATIONS } from './illustrations';
import { Illustration } from './illustration';

describe('Illustration', () => {
  it.each(Object.keys(ILLUSTRATIONS) as (keyof typeof ILLUSTRATIONS)[])(
    'draws "%s" with the current colour and hides it from screen readers',
    (name) => {
      const { container } = render(<Illustration illustration={{ name }} />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveAttribute('viewBox', '0 0 240 160');
      expect(svg).toHaveAttribute('stroke', 'currentColor');
      expect(container.firstElementChild).toHaveAttribute(
        'aria-hidden',
        'true',
      );
    },
  );

  it('is an accessible image when it has alt text', () => {
    render(<Illustration illustration={{ name: 'empty', alt: 'Empty box' }} />);
    expect(screen.getByRole('img', { name: 'Empty box' })).toBeInTheDocument();
  });

  it('takes its width from the theme tokens', () => {
    const css = () =>
      [...document.querySelectorAll('style')]
        .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
        .map((r) => r.cssText)
        .join('\n');
    render(
      <ThemeProvider tokens={{ layout: { illustration: '21rem' } }}>
        <Illustration illustration={{ name: 'empty' }} />
      </ThemeProvider>,
    );
    expect(css()).toMatch(/width: 21rem/);
  });

  it('renders nothing and warns once for an unknown name', () => {
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const { container } = render(
      <Illustration illustration={{ name: 'nope' as never }} />,
    );
    expect(container).toBeEmptyDOMElement();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('nope'));
    warn.mockRestore();
  });
});
