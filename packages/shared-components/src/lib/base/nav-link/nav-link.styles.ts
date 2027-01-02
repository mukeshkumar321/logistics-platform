import type { ElementType } from 'react';
import { ButtonBase } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import type { ThemeTokens } from '../../theme';

type NavLinkRootProps = {
  component?: ElementType;
  href?: string;
  active?: boolean;
  isDisabled?: boolean;
  collapsed?: boolean;
  collapseOnSmall?: boolean;
  opacityTokens: ThemeTokens['opacity'];
};

type NavLinkLabelProps = {
  collapsed?: boolean;
  collapseOnSmall?: boolean;
};

const createShouldForwardProp =
  (customPropNames: readonly string[]) =>
  (propName: PropertyKey): boolean =>
    typeof propName === 'string' &&
    !['ownerState', 'theme', 'sx', 'as', ...customPropNames].includes(propName);

export const NavLinkRoot = styled(ButtonBase, {
  shouldForwardProp: createShouldForwardProp([
    'active',
    'isDisabled',
    'collapsed',
    'collapseOnSmall',
    'opacityTokens',
  ]),
})<NavLinkRootProps>(
  ({
    theme,
    active,
    isDisabled,
    collapsed,
    collapseOnSmall,
    opacityTokens,
  }) => ({
    display: 'flex',
    justifyContent: collapsed || collapseOnSmall ? 'center' : 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    width: '100%',
    padding: theme.spacing(1.25, 2),
    borderRadius: theme.shape.borderRadius,
    fontSize: theme.typography.body2.fontSize,
    fontWeight: active
      ? theme.typography.fontWeightBold
      : theme.typography.fontWeightMedium,
    color: active ? theme.palette.primary.main : theme.palette.text.primary,
    backgroundColor: active
      ? alpha(theme.palette.primary.main, opacityTokens.selected)
      : 'transparent',
    opacity: isDisabled ? opacityTokens.disabled : 1,
    pointerEvents: isDisabled ? 'none' : 'auto',
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, opacityTokens.hover),
    },
    ...(collapseOnSmall &&
      !collapsed && {
        [theme.breakpoints.up('md')]: { justifyContent: 'flex-start' },
      }),
  }),
);

export const NavLinkLabel = styled('span', {
  shouldForwardProp: createShouldForwardProp(['collapsed', 'collapseOnSmall']),
})<NavLinkLabelProps>(({ theme, collapsed, collapseOnSmall }) => ({
  display: collapsed || collapseOnSmall ? 'none' : 'inline',
  ...(collapseOnSmall &&
    !collapsed && {
      [theme.breakpoints.up('md')]: { display: 'inline' },
    }),
}));
