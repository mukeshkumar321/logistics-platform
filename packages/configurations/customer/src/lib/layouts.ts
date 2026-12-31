import type { Layouts } from '@product/portal-sdk';
import layoutsJson from './fallback/layouts.json';

export const layouts = layoutsJson as unknown as Layouts;
