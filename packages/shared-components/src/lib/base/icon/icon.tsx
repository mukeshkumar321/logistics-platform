import { Box } from '@mui/material';
import { ICONS } from './icon-registry';
import type { IconProps } from './icon.types';

const warned = new Set<string>();

export function Icon({ icon, size = 20 }: IconProps) {
  if (icon.type === 'image') {
    return (
      <Box
        component="img"
        src={icon.value}
        alt={icon.alt ?? ''}
        sx={{ width: size, height: size, display: 'block' }}
      />
    );
  }
  if (icon.type === 'svg') {
    // Config is JSON, so the name can be anything at runtime.
    const Svg = (ICONS as Record<string, (typeof ICONS)[keyof typeof ICONS]>)[
      icon.name
    ];
    if (!Svg && !warned.has(icon.name)) {
      warned.add(icon.name);
      console.warn(`Unknown icon "${icon.name}"; rendering an empty space`);
    }
    return (
      <Box
        component="span"
        role={icon.alt ? 'img' : undefined}
        aria-label={icon.alt}
        aria-hidden={icon.alt ? undefined : true}
        sx={{
          width: size,
          height: size,
          display: 'inline-flex',
          flexShrink: 0,
          color: 'inherit',
        }}
      >
        {Svg && <Svg size={size} aria-hidden />}
      </Box>
    );
  }
  return (
    <Box
      component="span"
      aria-hidden
      sx={{ fontSize: size, lineHeight: 1, display: 'inline-flex' }}
    >
      {icon.value}
    </Box>
  );
}
