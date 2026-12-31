import type {
  ComponentExportModel,
  ConfigurationExportModel,
} from '@product/portal-sdk';
import { progressBarFallbackConfig } from './progress-bar.configuration';
import { RouteProgressBar } from './progress-bar.component';

export const PROGRESS_BAR_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'Shared.ProgressBar.Configuration',
  displayName: 'Progress Bar',
  value: progressBarFallbackConfig,
};

export const PROGRESS_BAR_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'Shared.ProgressBar.Component',
  component: RouteProgressBar,
  defaults: {
    configuration: PROGRESS_BAR_CONFIGURATION,
  },
};
