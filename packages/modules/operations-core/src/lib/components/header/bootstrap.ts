import type {
  ComponentExportModel,
  ConfigurationExportModel,
} from '@product/portal-sdk';
import { headerFallbackConfig } from './header.configuration';
import { Header } from './header.component';

export const HEADER_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Header.Configuration',
  displayName: 'Header',
  value: headerFallbackConfig,
};

export const HEADER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Header.Component',
  component: Header,
  defaults: {
    configuration: HEADER_CONFIGURATION,
  },
};
