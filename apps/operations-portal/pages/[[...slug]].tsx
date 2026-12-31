import type { GetServerSideProps } from 'next';
import { loadPortalConfig, matchRoute, stripPrefix } from '@product/portal-sdk';
import { layouts, routes } from '@product/configurations-operations';
import { portalRegistry } from '../portal-registry';

/** Catch-all dynamic route: every URL is resolved from the configuration (routes + layouts), not from files. */
export default (await portalRegistry)?.PortalRenderer;

// Server-side render so the real URL reaches the renderer, and load config per request
// (from the API when CONFIG_SOURCE=api, otherwise the bundled config).
// TODO: session, permissions, resolvePortalData (see code-life portals).
export const getServerSideProps: GetServerSideProps = async ({ resolvedUrl, res }) => {
  const portalConfig = await loadPortalConfig('operations', { routes, layouts });
  // Unknown URLs still render the "not available" page, but with a real 404 status.
  if (!matchRoute(portalConfig.routes, stripPrefix(resolvedUrl))) res.statusCode = 404;
  return { props: { portalConfig } };
};
