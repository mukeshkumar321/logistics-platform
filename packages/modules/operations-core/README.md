# @product/operations-core-module

Namespace `OperationsCore`. The operations portal shell: one **sidebar** with the brand at the top, the navigation in the middle and the account menu at the bottom. There is no top header.

| Component | Id                                  | Configuration (all overridable per client)                                                                                                                                                                                                        | Translations                            |
| --------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Sidebar   | `OperationsCore.Sidebar.Component`  | `top` and `bottom` (components placed in the rail: `{ type, position, permissions }`), `items` (`key, position, icon, target` route id`, action, permissions, disabled`), `collapsible`, `collapsedByDefault`, `collapsedOnRoutes`, `toggleIcons` | one label per item key, collapse/expand |
| Brand     | `OperationsCore.Brand.Component`    | `logoSrc`                                                                                                                                                                                                                                         | company name                            |
| User menu | `OperationsCore.UserMenu.Component` | `items`: `{ key, position, icon, action, emphasis, permissions }`, `kebabIcon`                                                                                                                                                                    | user name, item labels                  |

The collapse button sits at the top right of the sidebar; when collapsed the rail shows the logo, the icons and the avatar, and the button floats on the rail's edge. `Brand` and `UserMenu` hide their text when collapsed. `emphasis: true` renders a menu item as the outlined button at the bottom of the popup (Logout).

Actions: `navigate` (route id), `external`, `event`, `logout` (publishes `auth:logout` for the future auth module).
TODO: company, user name come from the session once auth exists (today they are translation strings).
