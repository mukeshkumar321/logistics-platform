import type { ConfigurationExportModel, LayoutElement } from '@product/portal-sdk';

export type HeaderElement = LayoutElement & { section: 'left' | 'right'; permissions?: string[] };
export type HeaderConfiguration = { elements: HeaderElement[] };

export const HEADER_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Header.Configuration',
  value: {
    elements: [
      { id: 'OperationsCore.Brand', type: 'OperationsCore.Brand.Component', section: 'left', position: 0 },
      { id: 'OperationsCore.Notifications', type: 'OperationsCore.Notifications.Component', section: 'right', position: 0, permissions: ['authenticated'] },
      { id: 'OperationsCore.UserMenu', type: 'OperationsCore.UserMenu.Component', section: 'right', position: 1, permissions: ['authenticated'] },
    ],
  } satisfies HeaderConfiguration,
};
