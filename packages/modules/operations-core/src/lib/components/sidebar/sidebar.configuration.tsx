import type { ActionConfig, ConfigurationExportModel } from '@product/portal-sdk';
import type { IconConfig } from '@product/shared-components';

export type SidebarItem = {
  key: string;
  label?: string;
  position?: number;
  icon?: IconConfig;
  target?: string;
  action?: ActionConfig;
  permissions?: string[];
  disabled?: boolean;
};

export type SidebarConfiguration = {
  collapsible: boolean;
  collapsedByDefault: boolean;
  collapsedOnRoutes: string[];
  toggleIcons: { collapse: IconConfig; expand: IconConfig };
  items: SidebarItem[];
};

const emoji = (value: string): IconConfig => ({ type: 'emoji', value });

export const SIDEBAR_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'OperationsCore.Sidebar.Configuration',
  value: {
    collapsible: true,
    collapsedByDefault: false,
    collapsedOnRoutes: [],
    toggleIcons: { collapse: emoji('«'), expand: emoji('»') },
    items: [
      { key: 'dashboard', position: 0, icon: emoji('📊'), target: 'OperationsDashboard.Dashboard.Route' },
      { key: 'shipments', position: 1, icon: emoji('📦'), target: 'OperationsShipments.Shipments.Route' },
      { key: 'dispatch', position: 2, icon: emoji('🧭'), target: 'OperationsDispatch.Dispatch.Route' },
      { key: 'fleet', position: 3, icon: emoji('🚚'), target: 'OperationsFleet.Fleet.Route' },
      { key: 'customers', position: 4, icon: emoji('👥'), target: 'OperationsCustomers.Customers.Route' },
      { key: 'reports', position: 5, icon: emoji('📈'), target: 'OperationsReports.Reports.Route' },
      { key: 'notifications', position: 6, icon: emoji('🔔'), target: 'OperationsNotifications.Notifications.Route' },
      { key: 'administration', position: 7, icon: emoji('⚙️'), target: 'OperationsAdministration.Administration.Route' },
    ],
  } satisfies SidebarConfiguration,
};
