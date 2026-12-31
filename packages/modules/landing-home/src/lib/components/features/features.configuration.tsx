import type { ConfigurationExportModel } from '@product/portal-sdk';

export const FEATURES_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.Features.Configuration',
  value: { items: [{ key: "tracking", icon: "📍" }, { key: "dispatch", icon: "🚚" }, { key: "tenants", icon: "🏢" }, { key: "alerts", icon: "🔔" }, { key: "documents", icon: "📄" }, { key: "branding", icon: "🎨" }] },
};
