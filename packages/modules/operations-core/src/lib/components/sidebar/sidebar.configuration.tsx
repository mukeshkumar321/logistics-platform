import type { ConfigurationExportModel } from '@product/portal-sdk';

/** A client can hide, reorder or disable (`disabled: true`) items by config. */
export const SIDEBAR_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Sidebar.Configuration',
  value: {
    items: [
      { key: 'dashboard', icon: '📊', path: '/dashboard' },
      { key: 'shipments', icon: '📦', path: '/shipments' },
      { key: 'dispatch', icon: '🧭', path: '/dispatch' },
      { key: 'fleet', icon: '🚚', path: '/fleet' },
      { key: 'customers', icon: '👥', path: '/customers' },
      { key: 'reports', icon: '📈', path: '/reports' },
      { key: 'notifications', icon: '🔔', path: '/notifications' },
      { key: 'administration', icon: '⚙️', path: '/administration' },
    ],
  },
};
