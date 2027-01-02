/**
 * Design tokens: every size, weight, width, radius, opacity and duration the
 * shared components use. The defaults below follow common market standards
 * (Material Design 3 / MUI, Tailwind, Bootstrap breakpoints) and are only the
 * code fallback: each value can be overridden from configuration
 * (`Core.Theme.Configuration` in config-product) with no rebuild.
 */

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
  primary: string;
  secondary: string;
  background: string;
  text: string;
};

/** Text styles the theme defines. Sizes are rem, fluid between `min` (phone) and `max` (desktop). */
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
  /** Selected entries of `brands`, `fonts` and `corners`. */
  brand: string;
  font: string;
  corner: string;
  brands: Record<string, Brand>;
  fonts: Record<string, string>;
  /** Border radius in px (`pill` is a large radius). */
  corners: Record<string, number>;
  statusColors: Record<StatusColor, { color: string; background: string }>;
  /** Base spacing unit in px; `gap={2}` in components means 2 × this. */
  spacing: number;
  /** Viewport widths (px) where `sm`, `md`, `lg`, `xl` layouts start. */
  breakpoints: { xs: number; sm: number; md: number; lg: number; xl: number };
  typography: {
    /** Viewport widths (px) between which text scales from `min` to `max`. */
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
    /** Text inputs stay at this size; smaller triggers zoom on iOS Safari. */
    inputSize: string;
  };
  /** Icon sizes in px. */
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
    progressHeight: string;
    avatar: { small: string; medium: string };
    floatingToggle: { top: string; right: string };
    /** Minimum tap area of icon buttons (icon size stays separate). */
    touchTarget: string;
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
  brand: 'default',
  font: 'system',
  corner: 'rounded',
  brands: {
    default: {
      primary: '#1d4ed8',
      secondary: '#0f766e',
      background: '#f8fafc',
      text: '#0f172a',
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
  // Sharp 0; rounded 8 (Tailwind rounded-lg); pill = Tailwind rounded-full.
  corners: { sharp: 0, rounded: 8, pill: 9999 },
  statusColors: {
    green: { color: '#1a7f37', background: '#dafbe1' },
    red: { color: '#b42318', background: '#fee4e2' },
    orange: { color: '#c2410c', background: '#ffedd5' },
    yellow: { color: '#8a6100', background: '#fef3c7' },
    purple: { color: '#6d28d9', background: '#ede9fe' },
    blue: { color: '#1d4ed8', background: '#dbeafe' },
    forest: { color: '#14532d', background: '#d1fae5' },
    neutral: { color: '#475569', background: '#e2e8f0' },
  },
  // Material Design 8dp grid.
  spacing: 8,
  // Material Design window size classes: compact < 600, medium 600-839 (900 in MUI), expanded 900+.
  breakpoints: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  typography: {
    // 360px = Material baseline phone; 1200px = Bootstrap xl container.
    viewport: { min: 360, max: 1200 },
    // CSS / Tailwind weight names.
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    scale: {
      // Material 3: display small 36px -> large 57px.
      display: {
        min: 2.25,
        max: 3.5625,
        weight: 'bold',
        lineHeight: 1.12,
        letterSpacing: '-0.02em',
      },
      // Material 3: headline medium 28px -> large 32px.
      heading: {
        min: 1.75,
        max: 2,
        weight: 'semibold',
        lineHeight: 1.25,
        letterSpacing: '-0.01em',
      },
      // Tailwind text-xl 20px -> Material title large 22px.
      title: { min: 1.25, max: 1.375, weight: 'semibold', lineHeight: 1.4 },
      // Tailwind text-lg 18px -> text-xl 20px.
      lead: { min: 1.125, max: 1.25, weight: 'regular', lineHeight: 1.5 },
      // 16px body, never below (mobile input zoom, WCAG reading size).
      body: { min: 1, max: 1, weight: 'regular', lineHeight: 1.5 },
      // Material body medium / Tailwind text-sm: 14px.
      small: { min: 0.875, max: 0.875, weight: 'regular', lineHeight: 1.43 },
      // Tailwind text-xs: 12px.
      caption: { min: 0.75, max: 0.75, weight: 'regular', lineHeight: 1.33 },
      // Material label large 14px; MUI small/large buttons 13px / 15px.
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
  // Material icon sizes: 16 (Heroicons micro), 20 (dense), 24 (standard), 32, 48.
  iconSizes: { xs: 16, sm: 20, md: 24, lg: 32, xl: 48 },
  layout: {
    // Material navigation drawer 256px; M3 navigation rail 80px.
    sidebarWidth: '16rem',
    sidebarCollapsedWidth: '5rem',
    // Tailwind max-w-xs 320px; leaves Material's 56px gap on narrow screens.
    drawerWidth: '20rem',
    drawerMaxWidth: 'calc(100vw - 3.5rem)',
    // Material top app bar 64px.
    headerHeight: '4rem',
    // Tailwind max-w-3xl / 5xl / 7xl: 768 / 1024 / 1280px.
    contentWidth: { narrow: '48rem', medium: '64rem', wide: '80rem' },
    // Card grid minimums on the 8px grid: 200 / 280 / 320px.
    gridColumn: { sm: '12.5rem', md: '17.5rem', lg: '20rem' },
    logoHeight: '2rem',
    // Material linear progress 4px.
    progressHeight: '0.25rem',
    // Material avatar 40px, small 32px.
    avatar: { small: '2rem', medium: '2.5rem' },
    floatingToggle: { top: '1.5rem', right: '-1rem' },
    // Material recommends 48dp touch targets (WCAG 2.2 AA minimum is 24px).
    touchTarget: '3rem',
  },
  // Material standard easing and 200ms (short4 / medium1 range).
  motion: { duration: '200ms', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  // Material state layers: disabled 38%, selected 12%, hover 4%; surface tint 5%; high-emphasis text 87%.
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

/**
 * Checks token values (after merging configuration over the defaults) so a bad
 * value cannot produce invalid CSS. Returns one problem per offending path.
 */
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

// Tokens are plain JSON, so this works where structuredClone is missing (jsdom, old browsers).
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

const getAt = (obj: unknown, path: string[]): unknown =>
  path.reduce<unknown>(
    (o, k) =>
      o && typeof o === 'object'
        ? (o as Record<string, unknown>)[k]
        : undefined,
    obj,
  );

/**
 * Replaces every invalid value with its default (or drops an invalid new
 * entry of an open map such as `brands`), so one bad key never breaks the page.
 */
export const repairTokens = (
  tokens: ThemeTokens,
): { tokens: ThemeTokens; problems: TokenProblem[] } => {
  const all: TokenProblem[] = [];
  let current = tokens;
  // A repair can expose another problem (e.g. a dropped brand that was selected).
  for (let pass = 0; pass < 3; pass++) {
    const problems = validateTokens(current);
    if (!problems.length) break;
    all.push(...problems);
    const fixed = clone(current) as unknown as Record<string, unknown>;
    for (const { path } of problems) {
      const parts = path.split('.');
      // An invalid entry of an open map (new brand, font, corner) is dropped whole.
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

/** Config overrides merged over the defaults (objects merge key by key, other values replace). */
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
