import { useMemo, type ReactNode } from 'react';
import {
  createTheme,
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
} from '@mui/material';
import { brands, corners, fonts } from './themes';

export type ThemeProviderProps = {
  brand?: string;
  font?: string;
  corner?: string;
  children: ReactNode;
};

export const createPortalTheme = (
  brand = 'default',
  font = 'system',
  corner = 'rounded',
) => {
  const b = brands[brand] ?? brands.default;
  return createTheme({
    palette: {
      primary: { main: b.primary },
      secondary: { main: b.secondary },
      background: { default: b.background },
      text: { primary: b.text },
    },
    typography: { fontFamily: fonts[font] ?? fonts.system },
    shape: { borderRadius: corners[corner] ?? corners.rounded },
  });
};

export function ThemeProvider({
  brand,
  font,
  corner,
  children,
}: ThemeProviderProps) {
  const theme = useMemo(
    () => createPortalTheme(brand, font, corner),
    [brand, font, corner],
  );
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
