export const CUSTOMER_PORTAL_URL =
  process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL ?? '/tracking';
export const OPERATIONS_PORTAL_URL: string | undefined =
  process.env.NEXT_PUBLIC_OPERATIONS_PORTAL_URL ??
  (process.env.NODE_ENV === 'production'
    ? undefined
    : 'http://localhost:4200/shipments');
