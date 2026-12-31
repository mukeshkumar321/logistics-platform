# @product/operations-core-module

Namespace `OperationsCore`. The operations portal's app shell: top **header** and left **sidebar**.
The shell itself is configuration (`Core.CoreLayout.Configuration` + `OperationsCore.BodyLayout.Configuration` in `config-product`): a header on top, then a row of sidebar + `Outlet` (where the page renders).

| Component | Id | Configuration (overridable per client) | Translations |
|---|---|---|---|
| Header | `OperationsCore.Header.Component` | `logoSrc` | company name (`brand`), user name and role |
| Sidebar | `OperationsCore.Sidebar.Component` | `items`: `{ key, icon, path, disabled? }` | one label per item key |

TODO: company name/logo and the signed-in user come from the session once auth exists (today they are translation strings).
