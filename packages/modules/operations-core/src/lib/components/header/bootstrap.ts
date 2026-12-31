import type { ComponentExportModel } from '@product/portal-sdk';
import { HEADER_CONFIGURATION } from './header.configuration';
import { Header } from './header.component';

export const HEADER_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'OperationsCore.Header.Component',
  component: Header,
  defaults: { configuration: HEADER_CONFIGURATION },
};
