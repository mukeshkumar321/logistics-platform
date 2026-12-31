import type { GetServerSideProps } from 'next';
import { loadPortalConfig, matchRoute, stripPrefix } from '@product/portal-sdk';
import {
  bundledConfigurations,
  layouts,
  routes,
} from '@product/configurations-operations';
import { portalRegistry } from '../portal-registry';

export default (await portalRegistry)?.PortalRenderer;

// TODO: session, permissions, resolvePortalData (see code-life portals).
export const getServerSideProps: GetServerSideProps = async ({
  resolvedUrl,
  res,
}) => {
  const portalConfig = await loadPortalConfig('operations', {
    routes,
    layouts,
    configurations: bundledConfigurations,
  });
  if (!matchRoute(portalConfig.routes, stripPrefix(resolvedUrl)))
    res.statusCode = 404;
  return { props: { portalConfig } };
};
