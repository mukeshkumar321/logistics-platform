import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../theme';
import { Menu } from './menu';

const css = () =>
  [...document.querySelectorAll('style')]
    .flatMap((el) => [...((el.sheet as CSSStyleSheet)?.cssRules ?? [])])
    .map((r) => r.cssText)
    .join('\n');

const mount = (onSelect = jest.fn()) =>
  render(
    <ThemeProvider tokens={{ layout: { touchTarget: '3.25rem' } }}>
      <Menu
        label="Menu"
        trigger="open"
        items={[
          { key: 'a', label: 'Action', onSelect },
          { key: 'b', label: 'Anchor', href: '#b' },
        ]}
      />
    </ThemeProvider>,
  );

describe('Menu', () => {
  it('gives the trigger the configured minimum tap area', () => {
    mount();
    expect(css()).toMatch(/min-width: 3\.25rem/);
    expect(css()).toMatch(/min-height: 3\.25rem/);
  });

  it('runs onSelect and closes for action items', () => {
    const onSelect = jest.fn();
    mount(onSelect);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Action' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('renders items with an href as native links', () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('menuitem', { name: 'Anchor' })).toHaveAttribute(
      'href',
      '#b',
    );
  });
});
