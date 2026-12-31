import type { AppModuleModel } from '@product/portal-sdk';
import { BRAND_COMPONENT } from './lib/components/brand/bootstrap';
import { SIDEBAR_COMPONENT } from './lib/components/sidebar/bootstrap';
import { USER_MENU_COMPONENT } from './lib/components/user-menu/bootstrap';

export const OperationsCoreModule: AppModuleModel = {
  id: 'OperationsCore',
  title: 'Operations Core',
  description:
    'Operations portal shell: sidebar with brand, navigation and user menu',
  exports: [SIDEBAR_COMPONENT, BRAND_COMPONENT, USER_MENU_COMPONENT],
};
