import type { AppModuleModel } from '@product/portal-sdk';
import { BRAND_COMPONENT } from './lib/components/brand/bootstrap';
import { HEADER_COMPONENT } from './lib/components/header/bootstrap';
import { NOTIFICATIONS_COMPONENT } from './lib/components/notifications/bootstrap';
import { SIDEBAR_COMPONENT } from './lib/components/sidebar/bootstrap';
import { USER_MENU_COMPONENT } from './lib/components/user-menu/bootstrap';

export const OperationsCoreModule: AppModuleModel = {
  id: 'OperationsCore',
  title: 'Operations Core',
  description:
    'Operations portal shell: header (brand, notifications, user menu) and sidebar navigation',
  exports: [
    HEADER_COMPONENT,
    BRAND_COMPONENT,
    NOTIFICATIONS_COMPONENT,
    USER_MENU_COMPONENT,
    SIDEBAR_COMPONENT,
  ],
};
