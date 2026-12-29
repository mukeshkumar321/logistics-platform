import { generateConfigurationService } from '@product/configurations-shared';
import { layouts } from './layouts';
import { routes } from './routes';
import { configurations } from './configurations';

export const getConfigurationService = () =>
  generateConfigurationService({ layouts, routes, configurations });
