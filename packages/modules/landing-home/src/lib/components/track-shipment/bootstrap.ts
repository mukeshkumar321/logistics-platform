import type {
  ComponentExportModel,
  ConfigurationExportModel,
  DatasourceExportModel,
  TranslationExportModel,
} from '@product/portal-sdk';
import { trackShipmentFallbackConfig } from './track-shipment.configuration';
import fallbackTranslations from './track-shipment.translations.json';
import { trackPublicShipment } from './track-shipment.datasource';
import { TrackShipment } from './track-shipment.component';

export const TRACK_SHIPMENT_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.TrackShipment.Configuration',
  displayName: 'Track Shipment',
  value: trackShipmentFallbackConfig,
};

export const TRACK_SHIPMENT_DATASOURCE: DatasourceExportModel = {
  type: 'DATASOURCE',
  id: 'LandingHome.TrackShipment.Datasource',
  value: trackPublicShipment,
};

export const TRACK_SHIPMENT_TRANSLATIONS: TranslationExportModel = {
  type: 'TRANSLATION',
  id: 'LandingHome.TrackShipment.Translations',
  value: {
    fallback: fallbackTranslations,
  },
};

export const TRACK_SHIPMENT_COMPONENT: ComponentExportModel = {
  type: 'COMPONENT',
  id: 'LandingHome.TrackShipment.Component',
  component: TrackShipment,
  defaults: {
    configuration: TRACK_SHIPMENT_CONFIGURATION,
    datasource: TRACK_SHIPMENT_DATASOURCE,
    translation: TRACK_SHIPMENT_TRANSLATIONS,
  },
};
