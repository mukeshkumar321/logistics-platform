import type { ComponentExportModel } from '@product/portal-sdk';
import { TRACK_SHIPMENT_CONFIGURATION } from './track-shipment.configuration';
import { TrackShipment } from './track-shipment.component';
import { trackPublicShipment } from './track-shipment.datasource';
import translations from './track-shipment.translations.json';

export const TRACK_SHIPMENT_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.TrackShipment.Component',
  component: TrackShipment,
  defaults: {
    configuration: TRACK_SHIPMENT_CONFIGURATION,
    translations: { value: translations },
    datasource: { type: 'DATASOURCE', id: 'LandingHome.TrackShipment.Datasource', value: trackPublicShipment },
  },
};
