import { useMemo, type ReactNode } from 'react';
import {
  createTheme,
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
} from '@mui/material';
import { logger } from '@product/logger';
import {
  defaultTokens,
  mergeTokens,
  repairTokens,
  type DeepPartial,
  type ThemeTokens,
  type TypeStyle,
} from './tokens';
import { TokensContext } from './tokens-context';

export type ThemeProviderProps = {
  /** Overrides from configuration, merged over the defaults. */
  tokens?: DeepPartial<ThemeTokens> | Record<string, unknown>;
  children: ReactNode;
};

/**
 * Fluid font size: `min` rem at the viewport `min` width, growing linearly to
 * `max` rem at the viewport `max` width, fixed outside that range.
 */
export const fluid = (
  min: number,
  max: number,
  viewport = defaultTokens.typography.viewport,
) => {
  if (min === max) return `${min}rem`;
  const slope = (((max - min) * 16) / (viewport.max - viewport.min)).toFixed(4);
  return `clamp(${min}rem, calc(${min}rem + ${slope} * (100vw - ${viewport.min}px)), ${max}rem)`;
};

export const createPortalTheme = (tokens: ThemeTokens = defaultTokens) => {
  const { typography: t } = tokens;
  const brand = tokens.brands[tokens.brand] ?? Object.values(tokens.brands)[0];
  const style = (name: TypeStyle) => {
    const s = t.scale[name];
    return {
      fontSize: fluid(s.min, s.max, t.viewport),
      fontWeight: t.weights[s.weight],
      lineHeight: s.lineHeight,
      ...(s.letterSpacing && { letterSpacing: s.letterSpacing }),
    };
  };
  return createTheme({
    palette: {
      primary: { main: brand.primary },
      secondary: { main: brand.secondary },
      background: { default: brand.background },
      text: { primary: brand.text },
    },
    spacing: tokens.spacing,
    breakpoints: { values: tokens.breakpoints },
    typography: {
      fontFamily: tokens.fonts[tokens.font] ?? Object.values(tokens.fonts)[0],
      fontWeightRegular: t.weights.regular,
      fontWeightMedium: t.weights.medium,
      fontWeightBold: t.weights.bold,
      h2: style('display'),
      h4: style('heading'),
      h6: style('title'),
      subtitle1: style('lead'),
      body1: style('body'),
      body2: style('small'),
      caption: style('caption'),
      button: { ...style('button'), textTransform: 'none' },
    },
    shape: {
      borderRadius:
        tokens.corners[tokens.corner] ?? Object.values(tokens.corners)[0],
    },
    components: {
      MuiInputBase: {
        styleOverrides: { root: { fontSize: t.inputSize } },
      },
      // MUI's small/large buttons set their own fixed sizes.
      MuiButton: {
        styleOverrides: {
          sizeSmall: style('buttonSmall'),
          sizeLarge: style('buttonLarge'),
        },
      },
    },
  });
};

export function ThemeProvider({ tokens, children }: ThemeProviderProps) {
  const merged = useMemo(() => {
    const { tokens: valid, problems } = repairTokens(mergeTokens(tokens));
    for (const p of problems)
      logger.warn(
        `Theme configuration: "${p.path}" ${p.message}; using the default`,
      );
    return valid;
  }, [tokens]);
  const theme = useMemo(() => createPortalTheme(merged), [merged]);
  return (
    <TokensContext.Provider value={merged}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </TokensContext.Provider>
  );
}
