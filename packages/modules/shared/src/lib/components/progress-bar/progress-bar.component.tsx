import { ProgressBar } from '@product/shared-components';
import {
  useConfiguration,
  useRouteProgress,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { ProgressBarConfiguration } from './progress-bar.types';

export function RouteProgressBar({ id }: ComponentProps) {
  const { configuration } = useConfiguration<ProgressBarConfiguration>(id);
  const t = useTranslations(id);
  const { visible, value } = useRouteProgress();
  return (
    <ProgressBar
      label={t.label}
      visible={visible}
      value={value}
      height={configuration.height}
    />
  );
}
