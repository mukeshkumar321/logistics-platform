import { Box } from '@mui/material';
import type { ProgressBarProps } from './progress-bar.types';

export function ProgressBar({
  label,
  value,
  visible,
  height = 3,
}: ProgressBarProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        height: 0,
        width: '100%',
        zIndex: 'tooltip',
        flexShrink: 0,
      }}
    >
      <Box
        role="progressbar"
        aria-label={label}
        aria-hidden={!visible}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value)}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${value}%`,
            bgcolor: 'primary.main',
            opacity: visible ? 1 : 0,
            transition:
              value === 0 ? 'none' : 'width 0.2s ease-out, opacity 0.25s ease',
          }}
        />
      </Box>
    </Box>
  );
}
