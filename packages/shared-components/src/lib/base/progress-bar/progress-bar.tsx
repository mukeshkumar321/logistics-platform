import { Box } from '@mui/material';
import type { ProgressBarProps } from './progress-bar.types';

export function ProgressBar({ value, visible, height = 3 }: ProgressBarProps) {
  return (
    <Box
      role="progressbar"
      aria-hidden={!visible}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      sx={{ height, width: '100%', overflow: 'hidden', flexShrink: 0 }}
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
  );
}
