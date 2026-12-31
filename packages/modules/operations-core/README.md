# @product/operations-core-module

Namespace `OperationsCore`. The operations portal shell. Every part is a separate plug-and-play component placed by configuration.

| Component     | Id                                       | Configuration (all overridable per client)                                                                                                                  | Translations                            |
| ------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Header        | `OperationsCore.Header.Component`        | `elements`: components to place, each `{ type, section: left\|right, position, permissions }`                                                               | —                                       |
| Brand         | `OperationsCore.Brand.Component`         | `logoSrc`                                                                                                                                                   | company name                            |
| Notifications | `OperationsCore.Notifications.Component` | `icon`, `action`                                                                                                                                            | label                                   |
| User menu     | `OperationsCore.UserMenu.Component`      | `items`: `{ key, position, icon, action, permissions }`                                                                                                     | user name/role, labels                  |
| Sidebar       | `OperationsCore.Sidebar.Component`       | `items` (`key, position, icon, target` route id `, action, permissions, disabled`), `collapsible`, `collapsedByDefault`, `collapsedOnRoutes`, `toggleIcons` | one label per item key, collapse/expand |

Actions: `navigate` (route id), `external`, `event`, `logout` (publishes `auth:logout` for the future auth module).
TODO: company, user name and role come from the session once auth exists (today they are translation strings).
