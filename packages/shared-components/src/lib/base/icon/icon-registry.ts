import {
  Bell,
  Car,
  ChartNoAxesCombined,
  ChevronsLeft,
  ChevronsRight,
  CircleHelp,
  Contact,
  EllipsisVertical,
  LayoutDashboard,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Route,
  Settings,
  Truck,
  User,
  Users,
  X,
} from 'lucide-react';

/**
 * Named icons available to configuration (`{ type: 'svg', name }`).
 * Source: Lucide (https://lucide.dev, ISC). Import each icon explicitly so only
 * these ship in the bundle, and add a name here before using it in config.
 */
export const ICONS = {
  bell: Bell,
  car: Car,
  'chart-no-axes-combined': ChartNoAxesCombined,
  'chevrons-left': ChevronsLeft,
  'chevrons-right': ChevronsRight,
  'circle-help': CircleHelp,
  contact: Contact,
  'ellipsis-vertical': EllipsisVertical,
  'layout-dashboard': LayoutDashboard,
  menu: Menu,
  package: Package,
  'panel-left-close': PanelLeftClose,
  'panel-left-open': PanelLeftOpen,
  route: Route,
  settings: Settings,
  truck: Truck,
  user: User,
  users: Users,
  x: X,
} as const;

export type IconName = keyof typeof ICONS;
