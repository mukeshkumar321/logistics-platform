import type { AppModuleModel } from '@product/portal-sdk';
import { PROGRESS_BAR_COMPONENT } from './lib/components/progress-bar/bootstrap';

export const SharedModule: AppModuleModel = {
  id: 'Shared',
  title: 'Shared',
  description:
    'Components any portal can place by configuration: route progress bar',
  exports: [PROGRESS_BAR_COMPONENT],
};
