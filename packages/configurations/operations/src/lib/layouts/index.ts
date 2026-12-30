import { overview } from './overview';
import { shipments } from './shipments';

/** Import each domain file and spread it here. */
export const layouts = {
  ...overview,
  ...shipments,
  'Core.CoreLayout.Configuration': {
    gap: 'none',
    elements: [],
  },
};
