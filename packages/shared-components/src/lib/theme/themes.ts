export type StatusColor =
  | 'green'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'purple'
  | 'blue'
  | 'forest'
  | 'neutral';

export const statusPalette: Record<
  StatusColor,
  { color: string; background: string }
> = {
  green: { color: '#1a7f37', background: '#dafbe1' },
  red: { color: '#b42318', background: '#fee4e2' },
  orange: { color: '#c2410c', background: '#ffedd5' },
  yellow: { color: '#8a6100', background: '#fef3c7' },
  purple: { color: '#6d28d9', background: '#ede9fe' },
  blue: { color: '#1d4ed8', background: '#dbeafe' },
  forest: { color: '#14532d', background: '#d1fae5' },
  neutral: { color: '#475569', background: '#e2e8f0' },
};

export type Brand = {
  primary: string;
  secondary: string;
  background: string;
  text: string;
};

export const brands: Record<string, Brand> = {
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
};

export const fonts: Record<string, string> = {
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  poppins: 'Poppins, system-ui, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "Cascadia Code", Consolas, monospace',
};

export const corners: Record<string, number> = {
  sharp: 0,
  rounded: 8,
  pill: 20,
};
