import { Card as MuiCard, CardContent, CardHeader } from '@mui/material';
import { useTokens } from '../../theme';
import type { CardProps } from './card.types';

export function Card({ title, action, children, hover }: CardProps) {
  const { layout, motion } = useTokens();
  return (
    <MuiCard
      variant="outlined"
      sx={
        hover
          ? {
              transition: `transform ${motion.duration} ${motion.easing}, box-shadow ${motion.duration} ${motion.easing}, border-color ${motion.duration} ${motion.easing}`,
              '&:hover': {
                borderColor: 'primary.light',
                boxShadow: 2,
                transform: `translateY(-${layout.cardHoverLift})`,
              },
              '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
                '&:hover': { transform: 'none' },
              },
            }
          : undefined
      }
    >
      {title && (
        <CardHeader
          title={title}
          action={action}
          titleTypographyProps={{ variant: 'h6' }}
        />
      )}
      <CardContent>{children}</CardContent>
    </MuiCard>
  );
}
