import { Box } from '@mui/material';
import { useTokens } from '../../theme';
import { ICONS } from '../icon';
import type { LogoProps } from './logo.types';

export function Logo({ src, icon, alt, height }: LogoProps) {
  const { layout } = useTokens();
  const size = height ?? layout.logoHeight;
  if (src) {
    return (
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ height: size, width: 'auto', display: 'block' }}
      />
    );
  }
  // Config is JSON, so the name can be anything at runtime.
  const Mark =
    icon && Object.prototype.hasOwnProperty.call(ICONS, icon)
      ? ICONS[icon]
      : undefined;
  if (!Mark) return null;
  return (
    <Box
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: '22%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
      }}
    >
      <Mark size="60%" aria-hidden />
    </Box>
  );
}
