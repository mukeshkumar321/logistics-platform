import { render, screen } from '@testing-library/react';
import { Icon } from './icon';

describe('Icon', () => {
  it('renders a named svg icon that follows the text colour and the size', () => {
    const { container } = render(
      <Icon icon={{ type: 'svg', name: 'truck' }} size={32} />,
    );
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('defaults to 20px and exposes alt text as an accessible image', () => {
    const { container } = render(
      <Icon icon={{ type: 'svg', name: 'bell', alt: 'Notifications' }} />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
    expect(screen.getByRole('img', { name: 'Notifications' })).toBeVisible();
  });

  it('renders an empty, same-size placeholder for an unknown name', () => {
    const warn = jest
      .spyOn(console, 'warn')
      .mockImplementation(() => undefined);
    const { container } = render(
      // JSON config can hold a name the registry does not know.
      <Icon icon={{ type: 'svg', name: 'nope' as never }} size={24} />,
    );
    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(container.firstElementChild).toHaveStyle({ width: '24px' });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('nope'));
    warn.mockRestore();
  });

  it('still renders emoji and image icons', () => {
    const { container, rerender } = render(
      <Icon icon={{ type: 'emoji', value: '📦' }} />,
    );
    expect(container).toHaveTextContent('📦');
    rerender(<Icon icon={{ type: 'image', value: '/a.svg', alt: 'A' }} />);
    expect(screen.getByAltText('A')).toHaveAttribute('src', '/a.svg');
  });
});
