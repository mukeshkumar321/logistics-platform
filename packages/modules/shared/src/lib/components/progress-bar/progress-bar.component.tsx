import { ProgressBar } from '@product/shared-components';
import {
  useConfiguration,
  useRouteProgress,
  type ComponentProps,
} from '@product/portal-sdk';
import type { ProgressBarConfiguration } from './progress-bar.types';

export function RouteProgressBar({ id }: ComponentProps) {
  const { configuration } = useConfiguration<ProgressBarConfiguration>(id);
  const { visible, value } = useRouteProgress();
  return (
    <ProgressBar
      visible={visible}
      value={value}
      height={configuration.height}
    />
  );
}
