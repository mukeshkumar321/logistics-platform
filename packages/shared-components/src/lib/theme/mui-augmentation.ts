import type { PaletteColor, PaletteColorOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    inverse: PaletteColor;
  }
  interface PaletteOptions {
    inverse?: PaletteColorOptions;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    inverse: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    'status-green': true;
    'status-red': true;
    'status-orange': true;
    'status-yellow': true;
    'status-purple': true;
    'status-blue': true;
    'status-forest': true;
    'status-neutral': true;
  }
}
