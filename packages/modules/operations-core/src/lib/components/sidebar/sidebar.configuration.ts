import type { SidebarConfiguration } from './sidebar.types';
import type { IconConfig } from '@product/shared-components';

const emoji = (value: string): IconConfig => ({ type: 'emoji', value });

export const sidebarFallbackConfig: SidebarConfiguration = {
  collapsible: true,
  collapsedByDefault: false,
  collapsedOnRoutes: [],
  toggleIcons: { collapse: emoji('«'), expand: emoji('»') },
  top: [
    {
      id: 'OperationsCore.Brand',
      type: 'OperationsCore.Brand.Component',
      position: 0,
    },
  ],
  bottom: [
    {
      id: 'OperationsCore.UserMenu',
      type: 'OperationsCore.UserMenu.Component',
      position: 0,
      permissions: ['authenticated'],
    },
  ],
  items: [
    {
      key: 'dashboard',
      position: 0,
      icon: emoji('📊'),
      target: 'OperationsDashboard.Dashboard.Route',
    },
    {
      key: 'shipments',
      position: 1,
      icon: emoji('📦'),
      target: 'OperationsShipments.Shipments.Route',
    },
    {
      key: 'dispatch',
      position: 2,
      icon: emoji('🧭'),
      target: 'OperationsDispatch.Dispatch.Route',
    },
    {
      key: 'fleet',
      position: 3,
      icon: emoji('🚚'),
      target: 'OperationsFleet.Fleet.Route',
    },
    {
      key: 'customers',
      position: 4,
      icon: emoji('👥'),
      target: 'OperationsCustomers.Customers.Route',
    },
    {
      key: 'reports',
      position: 5,
      icon: emoji('📈'),
      target: 'OperationsReports.Reports.Route',
    },
    {
      key: 'notifications',
      position: 6,
      icon: emoji('🔔'),
      target: 'OperationsNotifications.Notifications.Route',
    },
    {
      key: 'administration',
      position: 7,
      icon: emoji('⚙️'),
      target: 'OperationsAdministration.Administration.Route',
    },
  ],
};
