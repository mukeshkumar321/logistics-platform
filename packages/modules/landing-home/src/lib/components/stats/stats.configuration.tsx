import type { ConfigurationExportModel } from '@product/portal-sdk';

export const STATS_CONFIGURATION: ConfigurationExportModel = {
  type: 'CONFIGURATION',
  id: 'LandingHome.Stats.Configuration',
  value: { items: [{ key: "countries", value: "120+" }, { key: "shipments", value: "2.4M" }, { key: "onTime", value: "99.2%" }, { key: "support", value: "24/7" }] },
};
