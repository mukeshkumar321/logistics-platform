import type { ComponentExportModel } from '@product/portal-sdk';
import { TRACK_SHIPMENT_CONFIGURATION } from './track-shipment.configuration';
import { TrackShipment } from './track-shipment.component';

export const TRACK_SHIPMENT_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.TrackShipment.Component',
  component: TrackShipment,
  defaults: { configuration: TRACK_SHIPMENT_CONFIGURATION },
};
