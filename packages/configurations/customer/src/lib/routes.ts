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
    children: ['CustomerTracking.Tracking.Route'],
  },
  'CustomerTracking.Tracking.Route': {
    path: '/tracking',
    type: 'RowLayout',
    isActive: true,
    props: { configuration: 'CustomerTracking.TrackingLayout.Configuration' },
    name: 'Tracking',
    id: 'CustomerTracking.Tracking.Route',
  },
};
