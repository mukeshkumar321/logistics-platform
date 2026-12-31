/** Where the buttons point. The landing page is served by the customer portal, so the customer login is a relative link; set the env var if the portal is mounted under a prefix. */
export const CUSTOMER_PORTAL_URL = process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL ?? '/tracking';
export const OPERATIONS_PORTAL_URL = process.env.NEXT_PUBLIC_OPERATIONS_PORTAL_URL ?? 'http://localhost:4200/shipments';
