import { useCallback, useContext } from 'react';
import { logger } from '@product/logger';
import { publish } from './events';
import { useNavigate } from './navigation';
import { OverridesContext } from './overrides';

export type ActionConfig =
  | { type: 'navigate'; /** route id */ target: string }
  | { type: 'external'; url: string; newTab?: boolean }
  | { type: 'event'; name: string; payload?: unknown }
  | { type: 'logout'; /** route id to go to afterwards */ redirectTo?: string };

export const LOGOUT_EVENT = 'auth:logout';

export const useActionRunner = () => {
  const navigate = useNavigate();
  const { routes } = useContext(OverridesContext);

  const goTo = useCallback(
    (routeId: string) => {
      const path = routes?.[routeId]?.path;
      if (path === undefined)
        logger.warn(`Action target route "${routeId}" does not exist`);
      else void navigate(path);
    },
    [navigate, routes],
  );

  return useCallback(
    (action: ActionConfig) => {
      switch (action.type) {
        case 'navigate':
          return goTo(action.target);
        case 'external':
          return void window.open(
            action.url,
            action.newTab === false ? '_self' : '_blank',
            'noopener,noreferrer',
          );
        case 'event':
          return publish(action.name, action.payload);
        case 'logout':
          publish(LOGOUT_EVENT);
          return action.redirectTo ? goTo(action.redirectTo) : undefined;
      }
    },
    [goTo],
  );
};
