import type { ConfigurationExportModel } from '@product/portal-sdk';

export const TRACK_SHIPMENT_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.TrackShipment.Configuration',
  value: {
    statusColors: {
      Draft: 'neutral',
      Planned: 'neutral',
      'Picked up': 'blue',
      'In transit': 'blue',
      'Out for delivery': 'purple',
      Delivered: 'green',
      Delayed: 'orange',
      Exception: 'red',
      Cancelled: 'neutral',
    },
  },
};
