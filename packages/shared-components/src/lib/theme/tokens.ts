export type StatusColor =
  | 'green'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'purple'
  | 'blue'
  | 'forest'
  | 'neutral';

export type Brand = {
  mode?: 'light' | 'dark';
  primary: string;
  secondary: string;
  background: string;
  text: string;
  paper?: string;
  textSecondary?: string;
  divider?: string;
  backgroundImage?: string;
};

export type TypeStyle =
  | 'display'
  | 'heading'
  | 'title'
  | 'lead'
  | 'body'
  | 'small'
  | 'caption'
  | 'button'
  | 'buttonSmall'
  | 'buttonLarge';

export type FontWeightName =
  'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';

export type IconSizeName = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ThemeTokens = {
  brand: string;
  font: string;
  corner: string;
  brands: Record<string, Brand>;
  fonts: Record<string, string>;
  corners: Record<string, number>;
  statusColors: Record<StatusColor, { color: string; background: string }>;
  darkStatusColors: Record<StatusColor, { color: string; background: string }>;
  spacing: number;
  breakpoints: { xs: number; sm: number; md: number; lg: number; xl: number };
  typography: {
    viewport: { min: number; max: number };
    weights: Record<FontWeightName, number>;
    scale: Record<
      TypeStyle,
      {
        min: number;
        max: number;
        weight: FontWeightName;
        lineHeight: number;
        letterSpacing?: string;
      }
    >;
    inputSize: string;
  };
  iconSizes: Record<IconSizeName, number>;
  layout: {
    sidebarWidth: string;
    sidebarCollapsedWidth: string;
    drawerWidth: string;
    drawerMaxWidth: string;
    headerHeight: string;
    contentWidth: { narrow: string; medium: string; wide: string };
    gridColumn: { sm: string; md: string; lg: string };
    logoHeight: string;
    illustration: string;
    progressHeight: string;
    avatar: { small: string; medium: string };
    floatingToggle: { top: string; right: string };
    touchTarget: string;
    cardHoverLift: string;
  };
  motion: { duration: string; easing: string };
  opacity: {
    disabled: number;
    selected: number;
    hover: number;
    tint: number;
    inverse: number;
    inverseBorder: number;
  };
};

export const defaultTokens: ThemeTokens = {
  brand: 'dark',
  font: 'system',
  corner: 'rounded',
  brands: {
    default: {
      primary: '#1746a2',
      secondary: '#0f766e',
      background: '#f4f7fb',
      text: '#172b4d',
      backgroundImage:
        'radial-gradient(900px circle at 12% -10%, rgba(23, 70, 162, 0.08), transparent 60%), radial-gradient(800px circle at 100% 0%, rgba(15, 118, 110, 0.06), transparent 55%)',
    },
    dark: {
      mode: 'dark',
      primary: '#7aa7ff',
      secondary: '#4fd1c5',
      background: '#0b1220',
      paper: '#121b2e',
      text: '#e6edf7',
      textSecondary: '#9aa8bf',
      divider: 'rgba(148, 163, 184, 0.16)',
      backgroundImage:
        'radial-gradient(900px circle at 12% -10%, rgba(122, 167, 255, 0.18), transparent 60%), radial-gradient(800px circle at 100% 0%, rgba(79, 209, 197, 0.12), transparent 55%), linear-gradient(180deg, #0d1526 0%, #0b1220 45%, #080d19 100%)',
    },
    forest: {
      primary: '#14532d',
      secondary: '#a16207',
      background: '#f7faf7',
      text: '#10231a',
    },
    sapphire: {
      primary: '#4338ca',
      secondary: '#be185d',
      background: '#f8f7ff',
      text: '#1e1b4b',
    },
  },
  fonts: {
    system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    poppins: 'Poppins, system-ui, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, "Cascadia Code", Consolas, monospace',
  },
  corners: { sharp: 0, rounded: 8, pill: 9999 },
  statusColors: {
    green: { color: '#166534', background: '#dafbe1' },
    red: { color: '#b42318', background: '#fee4e2' },
    orange: { color: '#9a3412', background: '#ffedd5' },
    yellow: { color: '#8a6100', background: '#fef3c7' },
    purple: { color: '#6d28d9', background: '#ede9fe' },
    blue: { color: '#1d4ed8', background: '#dbeafe' },
    forest: { color: '#14532d', background: '#d1fae5' },
    neutral: { color: '#475569', background: '#e2e8f0' },
  },
  darkStatusColors: {
    green: { color: '#6ee7a0', background: 'rgba(34, 197, 94, 0.16)' },
    red: { color: '#ff9b94', background: 'rgba(239, 68, 68, 0.18)' },
    orange: { color: '#fdba74', background: 'rgba(249, 115, 22, 0.18)' },
    yellow: { color: '#fde68a', background: 'rgba(234, 179, 8, 0.16)' },
    purple: { color: '#c4b5fd', background: 'rgba(139, 92, 246, 0.20)' },
    blue: { color: '#93c5fd', background: 'rgba(59, 130, 246, 0.20)' },
    forest: { color: '#86efac', background: 'rgba(22, 101, 52, 0.35)' },
    neutral: { color: '#cbd5e1', background: 'rgba(148, 163, 184, 0.16)' },
  },
  spacing: 8,
  breakpoints: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  typography: {
    viewport: { min: 360, max: 1200 },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    scale: {
      display: {
        min: 2.25,
        max: 3.5625,
        weight: 'bold',
        lineHeight: 1.12,
        letterSpacing: '-0.02em',
      },
      heading: {
        min: 1.75,
        max: 2,
        weight: 'semibold',
        lineHeight: 1.25,
        letterSpacing: '-0.01em',
      },
      title: { min: 1.25, max: 1.375, weight: 'semibold', lineHeight: 1.4 },
      lead: { min: 1.125, max: 1.25, weight: 'regular', lineHeight: 1.5 },
      body: { min: 1, max: 1, weight: 'regular', lineHeight: 1.5 },
      small: { min: 0.875, max: 0.875, weight: 'regular', lineHeight: 1.43 },
      caption: { min: 0.75, max: 0.75, weight: 'regular', lineHeight: 1.33 },
      button: { min: 0.875, max: 0.875, weight: 'semibold', lineHeight: 1.75 },
      buttonSmall: {
        min: 0.8125,
        max: 0.8125,
        weight: 'semibold',
        lineHeight: 1.75,
      },
      buttonLarge: {
        min: 0.9375,
        max: 0.9375,
        weight: 'semibold',
        lineHeight: 1.75,
      },
    },
    inputSize: '1rem',
  },
  iconSizes: { xs: 16, sm: 20, md: 24, lg: 32, xl: 48 },
  layout: {
    sidebarWidth: '16rem',
    sidebarCollapsedWidth: '5rem',
    drawerWidth: '20rem',
    drawerMaxWidth: 'calc(100vw - 3.5rem)',
    headerHeight: '4rem',
    contentWidth: { narrow: '48rem', medium: '64rem', wide: '80rem' },
    gridColumn: { sm: '12.5rem', md: '17.5rem', lg: '20rem' },
    logoHeight: '2rem',
    illustration: '15rem',
    progressHeight: '0.25rem',
    avatar: { small: '2rem', medium: '2.5rem' },
    floatingToggle: { top: '1.5rem', right: '-1rem' },
    touchTarget: '3rem',
    cardHoverLift: '0.125rem',
  },
  motion: { duration: '200ms', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  opacity: {
    disabled: 0.38,
    selected: 0.12,
    hover: 0.04,
    tint: 0.05,
    inverse: 0.87,
    inverseBorder: 0.7,
  },
};

export type TokenProblem = { path: string; message: string };

const num = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v);

export const validateTokens = (t: ThemeTokens): TokenProblem[] => {
  const out: TokenProblem[] = [];
  const bad = (path: string, message: string) => out.push({ path, message });
  const positive = (path: string, v: unknown) =>
    num(v) && v > 0 ? true : (bad(path, 'must be a positive number'), false);
  const nonEmpty = (path: string, v: unknown) =>
    typeof v === 'string' && v.trim() !== ''
      ? true
      : (bad(path, 'must be a non-empty string'), false);
  const walkStrings = (path: string, v: unknown) => {
    if (v && typeof v === 'object')
      for (const [k, x] of Object.entries(v)) walkStrings(`${path}.${k}`, x);
    else nonEmpty(path, v);
  };

  positive('spacing', t.spacing);
  for (const [k, v] of Object.entries(t.iconSizes))
    positive(`iconSizes.${k}`, v);

  const bp = Object.values(t.breakpoints);
  if (!bp.every((v, i) => num(v) && v >= 0 && (i === 0 || v > bp[i - 1])))
    bad('breakpoints', 'must be numbers, increasing from xs to xl');

  const { viewport, weights, scale } = t.typography;
  if (!(
    num(viewport.min) &&
    num(viewport.max) &&
    viewport.min > 0 &&
    viewport.max > viewport.min
  ))
    bad('typography.viewport', 'min and max must be positive and max > min');
  for (const [k, v] of Object.entries(weights))
    if (!(Number.isInteger(v) && v >= 1 && v <= 1000))
      bad(`typography.weights.${k}`, 'must be a whole number from 1 to 1000');
  for (const [k, s] of Object.entries(scale)) {
    if (!(num(s.min) && num(s.max) && s.min > 0 && s.max >= s.min))
      bad(
        `typography.scale.${k}`,
        'min and max must be positive and max >= min',
      );
    if (!(s.weight in weights))
      bad(`typography.scale.${k}.weight`, `unknown weight "${s.weight}"`);
    positive(`typography.scale.${k}.lineHeight`, s.lineHeight);
  }
  nonEmpty('typography.inputSize', t.typography.inputSize);

  for (const [k, v] of Object.entries(t.opacity))
    if (!(num(v) && v >= 0 && v <= 1))
      bad(`opacity.${k}`, 'must be between 0 and 1');
  for (const [k, v] of Object.entries(t.corners))
    if (!(num(v) && v >= 0)) bad(`corners.${k}`, 'must be a number >= 0');
  for (const [name, b] of Object.entries(t.brands))
    for (const key of ['primary', 'secondary', 'background', 'text'] as const)
      nonEmpty(`brands.${name}.${key}`, b?.[key]);
  for (const [k, v] of Object.entries(t.fonts)) nonEmpty(`fonts.${k}`, v);
  if (!(t.brand in t.brands)) bad('brand', `unknown brand "${t.brand}"`);
  if (!(t.font in t.fonts)) bad('font', `unknown font "${t.font}"`);
  if (!(t.corner in t.corners)) bad('corner', `unknown corner "${t.corner}"`);
  walkStrings('layout', t.layout);
  walkStrings('motion', t.motion);
  return out;
};

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

const getAt = (obj: unknown, path: string[]): unknown =>
  path.reduce<unknown>(
    (o, k) =>
      o && typeof o === 'object'
        ? (o as Record<string, unknown>)[k]
        : undefined,
    obj,
  );

export const repairTokens = (
  tokens: ThemeTokens,
): { tokens: ThemeTokens; problems: TokenProblem[] } => {
  const all: TokenProblem[] = [];
  let current = tokens;
  for (let pass = 0; pass < 3; pass++) {
    const problems = validateTokens(current);
    if (!problems.length) break;
    all.push(...problems);
    const fixed = clone(current) as unknown as Record<string, unknown>;
    for (const { path } of problems) {
      const parts = path.split('.');
      const depth = parts[0] === 'brands' ? 2 : parts.length;
      const target = parts.slice(0, depth);
      const parent = getAt(fixed, target.slice(0, -1)) as
        Record<string, unknown> | undefined;
      const key = target[target.length - 1];
      if (!parent) continue;
      const fallback = getAt(defaultTokens, target);
      if (fallback === undefined) delete parent[key];
      else parent[key] = clone(fallback);
    }
    current = fixed as unknown as ThemeTokens;
  }
  return { tokens: current, problems: all };
};

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export const mergeTokens = (
  overrides?: DeepPartial<ThemeTokens> | Record<string, unknown>,
  base: ThemeTokens = defaultTokens,
): ThemeTokens => {
  const merge = (a: unknown, b: unknown): unknown => {
    if (!isRecord(a) || !isRecord(b)) return b === undefined ? a : b;
    const out: Record<string, unknown> = { ...a };
    for (const [k, v] of Object.entries(b)) out[k] = merge(a[k], v);
    return out;
  };
  return merge(base, overrides) as ThemeTokens;
};
