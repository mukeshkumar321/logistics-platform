import type { LayoutElement } from '@product/portal-sdk';

export type HeaderElement = LayoutElement & {
  section: 'left' | 'right';
  permissions?: string[];
};
export type HeaderConfiguration = { elements: HeaderElement[] };
