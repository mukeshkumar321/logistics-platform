import { Card as MuiCard, CardContent, CardHeader } from '@mui/material';
import type { CardProps } from './card.types';

export function Card({ title, action, children }: CardProps) {
  return (
    <MuiCard variant="outlined">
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
