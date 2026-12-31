import type { AppModuleModel } from '@product/portal-sdk';
import { getConfigurations } from '@product/configurations-shared';
import { SharedModule } from '@product/shared-module';
import { OperationsCoreModule } from '@product/operations-core-module';
import { OperationsShipmentsModule } from '@product/operations-shipments-module';
import { OperationsDispatchModule } from '@product/operations-dispatch-module';
import { OperationsFleetModule } from '@product/operations-fleet-module';
import { OperationsCustomersModule } from '@product/operations-customers-module';
import { OperationsDashboardModule } from '@product/operations-dashboard-module';
import { OperationsAdministrationModule } from '@product/operations-administration-module';
import { OperationsNotificationsModule } from '@product/operations-notifications-module';
import { OperationsReportsModule } from '@product/operations-reports-module';

export const modules: AppModuleModel[] = [
  SharedModule,
  OperationsCoreModule,
  OperationsShipmentsModule,
  OperationsDispatchModule,
  OperationsFleetModule,
  OperationsCustomersModule,
  OperationsDashboardModule,
  OperationsAdministrationModule,
  OperationsNotificationsModule,
  OperationsReportsModule,
];

export const configurations = getConfigurations(modules);
