import { registry } from '@product/portal-sdk';
import {
  bundledConfigurations,
  modules,
  layouts,
  routes,
} from '@product/configurations-operations';

const portalType = 'operations';

export const portalRegistry = Promise.resolve(
  registry()
    .init({
      portalType,
      backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL,
      cacheTimeToLive: Number(process.env.CACHE_TIME) || 120,
    })
    .registerModules(modules)
    .registerConfiguration({
      routes,
      layouts,
      configurations: bundledConfigurations,
    }),
);
