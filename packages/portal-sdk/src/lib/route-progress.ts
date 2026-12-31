import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export type RouteProgress = { visible: boolean; value: number };

const START_VALUE = 12;
const CEILING = 90;
const TRICKLE_MS = 200;
const HIDE_DELAY_MS = 250;

export const useRouteProgress = (): RouteProgress => {
  const { events } = useRouter();
  const [progress, setProgress] = useState<RouteProgress>({
    visible: false,
    value: 0,
  });

  useEffect(() => {
    let trickle: ReturnType<typeof setInterval> | undefined;
    let hide: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      clearTimeout(hide);
      clearInterval(trickle);
      setProgress({ visible: true, value: START_VALUE });
      trickle = setInterval(
        () =>
          setProgress((current) => ({
            visible: true,
            value: current.value + (CEILING - current.value) * 0.1,
          })),
        TRICKLE_MS,
      );
    };

    const finish = () => {
      clearInterval(trickle);
      setProgress({ visible: true, value: 100 });
      hide = setTimeout(
        () => setProgress({ visible: false, value: 0 }),
        HIDE_DELAY_MS,
      );
    };

    events.on('routeChangeStart', start);
    events.on('routeChangeComplete', finish);
    events.on('routeChangeError', finish);
    return () => {
      events.off('routeChangeStart', start);
      events.off('routeChangeComplete', finish);
      events.off('routeChangeError', finish);
      clearInterval(trickle);
      clearTimeout(hide);
    };
  }, [events]);

  return progress;
};
