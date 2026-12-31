import type { StatsConfiguration } from './stats.types';

export const statsFallbackConfig: StatsConfiguration = {
  items: [
    { key: 'countries', value: '120+' },
    { key: 'shipments', value: '2.4M' },
    { key: 'onTime', value: '99.2%' },
    { key: 'support', value: '24/7' },
  ],
};
