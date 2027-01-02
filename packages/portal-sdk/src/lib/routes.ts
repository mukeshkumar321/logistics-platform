import { useContext } from 'react';
import { matchRoute } from './config';
import { usePortalPath } from './navigation';
import { OverridesContext } from './overrides';

export const useRouteHref = (
  routeId: string | undefined,
): string | undefined => {
  const { routes } = useContext(OverridesContext);
  const { prefix } = usePortalPath();
  const route = routeId ? routes?.[routeId] : undefined;
  const path = route?.isActive === false ? undefined : route?.path;
  return path === undefined ? undefined : prefix + path;
};

export const useCurrentRoute = () => {
  const { routes } = useContext(OverridesContext);
  const { path } = usePortalPath();
  return routes ? matchRoute(routes, path) : undefined;
};
