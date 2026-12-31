import type { SegmentsType } from '@product/portal-sdk';
import routesJson from './fallback/routes.json';

export const routes = routesJson as unknown as SegmentsType;
