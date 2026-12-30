import { SegmentsType } from '@product/portal-sdk';

/**
 * Flat map of route segments. Route id shape: `<Namespace>.<Feature>.Route`.
 * Add each module route id to `root.children`.
 */
export const routes: SegmentsType = {
  root: {
    path: '',
    type: 'RowLayout',
    isActive: true,
    props: { configuration: 'Core.CoreLayout.Configuration' },
    name: 'root',
    id: 'root',
    children: ['OperationsShipments.Shipments.Route'],
  },
  'OperationsShipments.Shipments.Route': {
    path: '/shipments',
    type: 'RowLayout',
    isActive: true,
    props: { configuration: 'OperationsShipments.ShipmentsLayout.Configuration' },
    name: 'Shipments',
    id: 'OperationsShipments.Shipments.Route',
  },
};
