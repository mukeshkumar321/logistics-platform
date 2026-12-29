import { routerUtils, SegmentsType } from '@product/portal-sdk';

type Params = {
  layouts: Record<string, unknown>;
  routes: SegmentsType;
  configurations: Record<string, { value?: unknown }>;
};

/** Builds the read/getRoutes/getLayout service that a portal serves its routes + layouts from. */
export const generateConfigurationService = ({ layouts, routes, configurations }: Params) => ({
  read: async (keys: string[]) =>
    Object.fromEntries(keys.map((k) => [k, configurations[k]?.value ?? null])),
  getRoutes: async () => routerUtils.denormalize(['root'], { segments: routes }),
  getLayout: async (keys: string[]) => Object.fromEntries(keys.map((k) => [k, layouts[k]])),
});
