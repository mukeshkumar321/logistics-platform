import { Box } from '@mui/material';
import { logger } from '@product/logger';
import { ICONS } from './icon-registry';
import { useTokens } from '../../theme';
import { resolveIconSize } from './icon-sizes';
import type { IconProps } from './icon.types';

const warned = new Set<string>();

export function Icon({ icon, size: defaultSize }: IconProps) {
  const { iconSizes } = useTokens();
  const size = resolveIconSize(icon.size, defaultSize, iconSizes);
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
    const Svg = Object.prototype.hasOwnProperty.call(ICONS, icon.name)
      ? ICONS[icon.name]
      : undefined;
    if (!Svg && !warned.has(icon.name)) {
      warned.add(icon.name);
      logger.warn(`Unknown icon "${icon.name}"; rendering an empty space`);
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
