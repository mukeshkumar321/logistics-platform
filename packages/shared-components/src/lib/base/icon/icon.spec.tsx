import { render, screen } from '@testing-library/react';
import { logger } from '@product/logger';
import { ThemeProvider } from '../../theme';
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

  it('defaults to the md size (24px) and exposes alt text as an accessible image', () => {
    const { container } = render(
      <Icon icon={{ type: 'svg', name: 'bell', alt: 'Notifications' }} />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
    expect(screen.getByRole('img', { name: 'Notifications' })).toBeVisible();
  });

  it('renders an empty, same-size placeholder for an unknown name', () => {
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const { container } = render(
      // JSON config can hold a name the registry does not know.
      <Icon icon={{ type: 'svg', name: 'nope' as never }} size={24} />,
    );
    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(container.firstElementChild).toHaveStyle({ width: '24px' });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('nope'));
    warn.mockRestore();
  });

  it('treats inherited names as unknown icons', () => {
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const { container } = render(
      <Icon icon={{ type: 'svg', name: 'toString' as never }} />,
    );
    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('toString'));
    warn.mockRestore();
  });

  it('sizes icons from configuration tokens', () => {
    const { container, rerender } = render(
      <Icon icon={{ type: 'svg', name: 'truck', size: 'xl' }} />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '48');
    rerender(<Icon icon={{ type: 'svg', name: 'truck', size: 'xs' }} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '16');
  });

  it('lets the configured token win over the component default, which wins over md', () => {
    const { container, rerender } = render(
      <Icon icon={{ type: 'svg', name: 'truck', size: 'lg' }} size={18} />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '32');
    rerender(<Icon icon={{ type: 'svg', name: 'truck' }} size="sm" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
    rerender(<Icon icon={{ type: 'svg', name: 'truck' }} size={18} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '18');
    rerender(<Icon icon={{ type: 'svg', name: 'truck' }} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
  });

  it('ignores an unknown size token from JSON and uses the default', () => {
    const { container } = render(
      <Icon
        icon={{ type: 'svg', name: 'truck', size: 'huge' as never }}
        size="lg"
      />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '32');
  });

  it('applies size tokens to emoji and image icons too', () => {
    const { container, rerender } = render(
      <Icon icon={{ type: 'emoji', value: '📦', size: 'xl' }} />,
    );
    expect(container.firstElementChild).toHaveStyle({ fontSize: '48px' });
    rerender(<Icon icon={{ type: 'image', value: '/a.svg', size: 'sm' }} />);
    expect(container.querySelector('img')).toHaveStyle({ width: '20px' });
  });

  it('takes the pixel value of each token from the theme configuration', () => {
    const { container } = render(
      <ThemeProvider tokens={{ iconSizes: { lg: 40 } }}>
        <Icon icon={{ type: 'svg', name: 'truck', size: 'lg' }} />
      </ThemeProvider>,
    );
    expect(container.querySelector('svg')).toHaveAttribute('width', '40');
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
