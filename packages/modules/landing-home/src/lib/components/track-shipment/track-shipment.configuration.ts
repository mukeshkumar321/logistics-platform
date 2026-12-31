import type { TrackShipmentConfiguration } from './track-shipment.types';

export const trackShipmentFallbackConfig: TrackShipmentConfiguration = {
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
};
