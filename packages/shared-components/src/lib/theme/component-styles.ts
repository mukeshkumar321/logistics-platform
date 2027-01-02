import { alpha, type Components, type Theme } from '@mui/material/styles';
import type { Brand, StatusColor, ThemeTokens } from './tokens';
export const portalClasses = {
  sectionBrand: 'PortalSection-brand',
  sectionTinted: 'PortalSection-tinted',
  navLink: 'PortalNavLink-root',
  iconBadge: 'PortalIconBadge-root',
  iconBadgeError: 'PortalIconBadge-error',
} as const;

const c = portalClasses;

export const portalComponents = (
  theme: Theme,
  tokens: ThemeTokens,
  brand: Brand,
): Components<Theme> => {
  const { palette: p } = theme;
  const { opacity } = tokens;
  const dark = brand.mode === 'dark';
  const status = dark ? tokens.darkStatusColors : tokens.statusColors;

  return {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': { '--illustration-paper': p.background.paper },
        ...(brand.backgroundImage && {
          body: {
            backgroundImage: brand.backgroundImage,
            backgroundAttachment: 'fixed',
            backgroundRepeat: 'no-repeat',
            minHeight: '100vh',
          },
        }),
        [`.${c.sectionBrand}`]: {
          color: p.primary.contrastText,
          // the end of the gradient is the shade with the best contrast for the text
          background: `linear-gradient(135deg, ${dark ? p.primary.light : p.primary.dark} 0%, ${p.primary.main} 100%)`,
        },
        [`.${c.sectionTinted}`]: {
          background: alpha(p.primary.main, opacity.tint),
        },
        [`.${c.navLink}.MuiButtonBase-root`]: {
          color: p.text.primary,
          '&:hover': {
            backgroundColor: alpha(p.primary.main, opacity.hover),
          },
          '&[aria-current="page"]': {
            color: p.primary.main,
            backgroundColor: alpha(p.primary.main, opacity.selected),
          },
        },
        [`.${c.iconBadge}`]: {
          color: p.primary.main,
          backgroundColor: alpha(p.primary.main, opacity.selected),
          [`&.${c.iconBadgeError}`]: {
            color: p.error.main,
            backgroundColor: alpha(p.error.main, opacity.selected),
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: p.background.paper } },
    },
    MuiChip: {
      variants: (Object.keys(status) as StatusColor[]).map((key) => ({
        props: { variant: `status-${key}` as const },
        style: {
          color: status[key].color,
          backgroundColor: status[key].background,
        },
      })),
    },
    ...(dark && {
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
          outlined: { borderColor: brand.divider },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${brand.divider}`,
            boxShadow: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.25)',
          },
        },
      },
    }),
  };
};
