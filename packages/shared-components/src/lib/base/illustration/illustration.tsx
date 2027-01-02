import { Box } from '@mui/material';
import { logger } from '@product/logger';
import { useTokens } from '../../theme';
import { ILLUSTRATIONS } from './illustrations';
import type { IllustrationProps } from './illustration.types';

const warned = new Set<string>();

/**
 * The illustration to draw, or undefined when the name is unknown (config is
 * JSON, so it can be anything). Callers use this to fall back to an icon.
 */
export const resolveIllustration = (
  illustration?: IllustrationProps['illustration'] | null,
) => {
  if (!illustration) return undefined;
  if (Object.prototype.hasOwnProperty.call(ILLUSTRATIONS, illustration.name))
    return illustration;
  if (!warned.has(illustration.name)) {
    warned.add(illustration.name);
    logger.warn(`Unknown illustration "${illustration.name}"; using the icon`);
  }
  return undefined;
};

export function Illustration({ illustration }: IllustrationProps) {
  const { layout } = useTokens();
  const resolved = resolveIllustration(illustration);
  if (!resolved) return null;
  const Drawing = ILLUSTRATIONS[resolved.name];
  return (
    <Box
      role={resolved.alt ? 'img' : undefined}
      aria-label={resolved.alt}
      aria-hidden={resolved.alt ? undefined : true}
      sx={{
        color: 'primary.main',
        // surface colour for the parts of a drawing that mask what is behind them
        '--illustration-paper': (theme) => theme.palette.background.paper,
        width: layout.illustration,
        maxWidth: '100%',
        '& svg': { display: 'block', width: '100%', height: 'auto' },
      }}
    >
      <Drawing />
    </Box>
  );
}
