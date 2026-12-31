import type { AppModuleModel } from '@product/portal-sdk';
import { HEADER_COMPONENT } from './lib/components/header/bootstrap';
import { SIDEBAR_COMPONENT } from './lib/components/sidebar/bootstrap';

export const OperationsCoreModule: AppModuleModel = {
  id: 'OperationsCore',
  title: 'Operations Core',
  description: 'Operations portal shell: top header and sidebar navigation',
  exports: [HEADER_COMPONENT, SIDEBAR_COMPONENT],
};
