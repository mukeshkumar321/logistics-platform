import { registry } from '@product/portal-sdk';
import { modules } from '@product/configurations-agent';

const portalType = 'agent';

export const portalRegistry = Promise.resolve(
  registry()
    .init({
      portalType,
      backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL,
      cacheTimeToLive: Number(process.env.CACHE_TIME) || 120,
    })
    .registerModules(modules),
);
