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

describe('dark brand', () => {
  it('uses dark mode and the configured brand colors', () => {
    const theme = createPortalTheme(mergeTokens({ brand: 'dark' }));
    expect(theme.palette.mode).toBe('dark');
    expect(theme.palette.background.default).toBe('#0b1220');
    expect(theme.palette.background.paper).toBe('#121b2e');
    expect(theme.palette.text.primary).toBe('#e6edf7');
    expect(theme.palette.text.secondary).toBe('#9aa8bf');
    expect(theme.palette.primary.main).toBe('#7aa7ff');
  });
  it('keeps existing brands in light mode by default', () => {
    expect(createPortalTheme(mergeTokens({ brand: 'default' })).palette.mode).toBe('light');
  });
});

describe('text on the brand colour, in both modes', () => {
  const ratio = (a: string, b: string) => {
    const lum = (hex: string) => {
      const [r, g, b2] = [1, 3, 5].map((i) => {
        const v = parseInt(hex.slice(i, i + 2), 16) / 255;
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b2;
    };
    const [x, y] = [lum(a), lum(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  it.each(['default', 'dark', 'forest', 'sapphire'])(
    '%s: body text, secondary text and primary stay readable on page and surface',
    (brand) => {
      const b = defaultTokens.brands[brand];
      const paper = b.paper ?? '#ffffff';
      expect(ratio(b.text, b.background)).toBeGreaterThanOrEqual(7);
      expect(ratio(b.primary, b.background)).toBeGreaterThanOrEqual(4.5);
      expect(ratio(b.primary, paper)).toBeGreaterThanOrEqual(4.5);
      if (b.textSecondary)
        expect(ratio(b.textSecondary, paper)).toBeGreaterThanOrEqual(4.5);
    },
  );
  it('uses dark status colours on the dark brand', () => {
    expect(defaultTokens.darkStatusColors.green.color).not.toBe(
      defaultTokens.statusColors.green.color,
    );
    expect(Object.keys(defaultTokens.darkStatusColors).sort()).toEqual(
      Object.keys(defaultTokens.statusColors).sort(),
    );
  });
  it('picks a readable contrast text for the primary in each mode', () => {
    const light = createPortalTheme(mergeTokens({ brand: 'default' }));
    const dark = createPortalTheme(mergeTokens({ brand: 'dark' }));
    expect(light.palette.primary.contrastText).toBe('#fff');
    expect(dark.palette.primary.contrastText).not.toBe('#fff');
  });
});
describe('colours live in the theme, not in components', () => {
  it.each(['default', 'dark'])('%s: inverse slot and status variants exist', (brand) => {
    const theme = createPortalTheme(mergeTokens({ brand }));
    const primary = theme.palette.primary;
    expect(theme.palette.inverse.main).toBe(primary.contrastText);
    expect(theme.palette.inverse.contrastText).toBe(primary.main);
    const variants = theme.components?.MuiChip?.variants ?? [];
    expect(variants).toHaveLength(Object.keys(defaultTokens.statusColors).length);
  });
  it('switches the status colours with the mode', () => {
    const colorOf = (brand: string) =>
      (createPortalTheme(mergeTokens({ brand })).components?.MuiChip?.variants ?? [])
        .find((v) => (v.props as { variant?: string }).variant === 'status-green')
        ?.style;
    expect(colorOf('default')).toMatchObject({ color: '#166534' });
    expect(colorOf('dark')).toMatchObject({ color: '#6ee7a0' });
  });
});
