import type { FeaturesConfiguration } from './features.types';

export const featuresFallbackConfig: FeaturesConfiguration = {
  items: [
    { key: 'tracking', icon: { type: 'svg', name: 'map-pin' } },
    { key: 'dispatch', icon: { type: 'svg', name: 'truck' } },
    { key: 'tenants', icon: { type: 'svg', name: 'building-2' } },
    { key: 'alerts', icon: { type: 'svg', name: 'bell' } },
    { key: 'documents', icon: { type: 'svg', name: 'file-text' } },
    { key: 'branding', icon: { type: 'svg', name: 'palette' } },
  ],
};
