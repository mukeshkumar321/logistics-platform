import { overview } from './overview';

/** Import each domain file and spread it here. */
export const layouts = {
  ...overview,
  'Core.CoreLayout.Configuration': {
    gap: 'none',
    elements: [],
  },
};
