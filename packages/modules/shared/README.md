# @product/shared-module

Namespace `Shared`, tag `scope:shared`: components every portal can place by configuration. A portal registers `SharedModule`; **what it shows is configuration** (`config-product/src/<portal>/configurations/productOob/`, bundled into the portal by `yarn sync-fallback`, overridable from MongoDB). The defaults in the code are neutral (no portal routes, no portal names).

| Component          | Id                             | Configuration                                                                                                                                                                                                | Translations                            |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| Sidebar            | `Shared.Sidebar.Component`     | `top` / `bottom` (components placed in the rail), `items` (`key, position, icon, target` route id`, action, permissions, disabled`), `collapsible`, `collapsedByDefault`, `collapsedOnRoutes`, `toggleIcons` | one label per item key, collapse/expand |
| Brand              | `Shared.Brand.Component`       | `logoSrc`                                                                                                                                                                                                    | company name                            |
| User menu          | `Shared.UserMenu.Component`    | `items`: `{ key, position, icon, action, emphasis, permissions }`, `kebabIcon`                                                                                                                               | user name, item labels                  |
| Route progress bar | `Shared.ProgressBar.Component` | `height` (px)                                                                                                                                                                                                | accessible label                        |

The sidebar has the brand at the top with the collapse button at its top right, the navigation in the middle, and the account menu at the bottom under a divider. When collapsed the rail shows the logo, the icons and the avatar, and the button floats on the rail's edge; `Brand` and `UserMenu` read that state from `sidebar-state.tsx`. `emphasis: true` renders a menu item as the outlined button (Logout). The progress bar takes no layout space: it is drawn over the top 3 px of what follows it, only while a page loads.

Actions: `navigate` (route id), `external`, `event`, `logout` (publishes `auth:logout` for the future auth module).
TODO: company and user name come from the session once auth exists (today they are translation strings).
