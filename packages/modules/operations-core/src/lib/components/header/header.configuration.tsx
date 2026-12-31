import type { ConfigurationExportModel } from '@product/portal-sdk';

export const HEADER_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Header.Configuration',
  /** `logoSrc`: image URL; a client can point it at their own logo. */
  value: { logoSrc: '/favicon.svg' },
};
