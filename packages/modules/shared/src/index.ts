import type { AppModuleModel } from '@product/portal-sdk';
import { BRAND_COMPONENT } from './lib/components/brand/bootstrap';
import { PROGRESS_BAR_COMPONENT } from './lib/components/progress-bar/bootstrap';
import { SIDEBAR_COMPONENT } from './lib/components/sidebar/bootstrap';
import { USER_MENU_COMPONENT } from './lib/components/user-menu/bootstrap';
import { NOT_FOUND_COMPONENT } from './lib/components/not-found/bootstrap';
import { EMPTY_PAGE_COMPONENT } from './lib/components/empty-page/bootstrap';

export const SharedModule: AppModuleModel = {
  id: 'Shared',
  title: 'Shared',
  description:
    'Components every portal can place by configuration: sidebar, brand, user menu and route progress bar',
  exports: [
    SIDEBAR_COMPONENT,
    BRAND_COMPONENT,
    USER_MENU_COMPONENT,
    PROGRESS_BAR_COMPONENT,
    NOT_FOUND_COMPONENT,
    EMPTY_PAGE_COMPONENT,
  ],
};
