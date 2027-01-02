import { render, screen } from '@testing-library/react';
import { logger } from '@product/logger';
import { createPortalTheme, fluid, ThemeProvider } from './theme-provider';
import {
  defaultTokens,
  mergeTokens,
  repairTokens,
  validateTokens,
} from './tokens';
import { useTokens } from './tokens-context';

describe('fluid()', () => {
  it('runs from the phone size to the desktop size between the viewport bounds', () => {
    expect(fluid(1, 2, { min: 360, max: 1200 })).toBe(
      'clamp(1rem, calc(1rem + 0.0190 * (100vw - 360px)), 2rem)',
    );
  });
  it('is a plain size when min and max are equal', () => {
    expect(fluid(1, 1)).toBe('1rem');
  });
});

describe('mergeTokens()', () => {
  it('merges config over the defaults key by key', () => {
    const t = mergeTokens({
      iconSizes: { md: 28 },
      layout: { sidebarWidth: '18rem' },
    });
    expect(t.iconSizes).toEqual({ ...defaultTokens.iconSizes, md: 28 });
    expect(t.layout.sidebarWidth).toBe('18rem');
    expect(t.layout.drawerWidth).toBe(defaultTokens.layout.drawerWidth);
  });
  it('returns the defaults without overrides', () => {
    expect(mergeTokens()).toEqual(defaultTokens);
  });
});

describe('theme from tokens', () => {
  it('scales display, heading, title and lead with the viewport, and keeps body at 16px', () => {
    const { typography } = createPortalTheme();
    for (const v of ['h2', 'h4', 'h6', 'subtitle1'] as const)
      expect(typography[v].fontSize).toMatch(/^clamp\(.*\)$/);
    expect(typography.body1.fontSize).toBe('1rem');
    expect(typography.body2.fontSize).toBe('0.875rem');
    expect(typography.caption.fontSize).toBe('0.75rem');
  });

  it('takes sizes, weights and spacing from the tokens', () => {
    const theme = createPortalTheme(
      mergeTokens({
        spacing: 4,
        typography: {
          scale: { body: { min: 1.25, max: 1.25 } },
          weights: { bold: 900 },
        },
      }),
    );
    expect(theme.spacing(2)).toBe('8px');
    expect(theme.typography.body1.fontSize).toBe('1.25rem');
    expect(theme.typography.fontWeightBold).toBe(900);
  });

  it('takes breakpoints from the tokens', () => {
    const theme = createPortalTheme(mergeTokens({ breakpoints: { md: 1024 } }));
    expect(theme.breakpoints.values.md).toBe(1024);
    expect(theme.breakpoints.values.sm).toBe(600);
  });

  it('selects brand, font and corner from the tokens', () => {
    const theme = createPortalTheme(
      mergeTokens({ brand: 'forest', font: 'mono', corner: 'sharp' }),
    );
    expect(theme.palette.primary.main).toBe(
      defaultTokens.brands.forest.primary,
    );
    expect(theme.typography.fontFamily).toBe(defaultTokens.fonts.mono);
    expect(theme.shape.borderRadius).toBe(0);
  });

  it('keeps text inputs at the configured size so iOS does not zoom', () => {
    expect(
      createPortalTheme().components?.MuiInputBase?.styleOverrides,
    ).toEqual({ root: { fontSize: '1rem' } });
  });
});

describe('ThemeProvider', () => {
  function Probe() {
    const { iconSizes, layout } = useTokens();
    return (
      <p>
        {iconSizes.md}|{layout.sidebarWidth}
      </p>
    );
  }
  it('provides the defaults, and configuration overrides them', () => {
    const { rerender } = render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByText('24|16rem')).toBeInTheDocument();
    rerender(
      <ThemeProvider
        tokens={{ iconSizes: { md: 28 }, layout: { sidebarWidth: '18rem' } }}
      >
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByText('28|18rem')).toBeInTheDocument();
  });
});

describe('token validation', () => {
  it('accepts the defaults', () => {
    expect(validateTokens(defaultTokens)).toEqual([]);
  });

  it('reports invalid values with their path', () => {
    const paths = validateTokens(
      mergeTokens({
        spacing: -1,
        iconSizes: { md: 0 },
        typography: { viewport: { min: 1200, max: 360 } },
        opacity: { disabled: 2 },
        brand: 'missing',
      }),
    ).map((p) => p.path);
    expect(paths).toEqual(
      expect.arrayContaining([
        'spacing',
        'iconSizes.md',
        'typography.viewport',
        'opacity.disabled',
        'brand',
      ]),
    );
  });

  it('repairs only the invalid values and keeps valid overrides', () => {
    const { tokens, problems } = repairTokens(
      mergeTokens({
        iconSizes: { md: -5, lg: 40 },
        layout: { sidebarWidth: '' },
      }),
    );
    expect(problems.length).toBe(2);
    expect(tokens.iconSizes.md).toBe(defaultTokens.iconSizes.md);
    expect(tokens.iconSizes.lg).toBe(40);
    expect(tokens.layout.sidebarWidth).toBe(defaultTokens.layout.sidebarWidth);
  });

  it('drops an incomplete new brand instead of breaking the theme', () => {
    const { tokens } = repairTokens(
      mergeTokens({
        brands: { acme: { primary: '#123456' } },
      } as never),
    );
    expect(tokens.brands.acme).toBeUndefined();
    expect(tokens.brands.default).toBeDefined();
  });
});

describe('ThemeProvider with invalid configuration', () => {
  function Probe() {
    return <p>{useTokens().iconSizes.md}</p>;
  }
  it('warns and falls back to the default value', () => {
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    render(
      <ThemeProvider tokens={{ iconSizes: { md: -3 } }}>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByText('24')).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('iconSizes.md'));
    warn.mockRestore();
  });
});
