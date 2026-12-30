import { overview } from './overview';
import { tracking } from './tracking';

/** Import each domain file and spread it here. */
export const layouts = {
  ...overview,
  ...tracking,
  'Core.CoreLayout.Configuration': {
    gap: 'none',
    elements: [],
  },
};
