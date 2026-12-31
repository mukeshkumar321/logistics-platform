# Conventions

## Names
| Thing | Rule | Example |
|---|---|---|
| Module folder | `<portal>-<domain>` kebab-case | `operations-shipments` |
| Namespace | PascalCase of the **module folder** (never the portal config) | `OperationsShipments` |
| Component folder | kebab-case | `shipments-list/` |
| Component id | `<Namespace>.<Name>.Component` | `OperationsShipments.ShipmentsList.Component` |
| Constants | upper-snake of the component folder + `_COMPONENT` / `_CONFIGURATION` | `shipments-list` → `SHIPMENTS_LIST_COMPONENT`, `SHIPMENTS_LIST_CONFIGURATION` |
| Route id | `<Namespace>.<Feature>.Route` | `OperationsShipments.Shipments.Route` |
| Layout key | `<Namespace>.<Feature>Layout.Configuration` | `OperationsShipments.ShipmentsLayout.Configuration` |
| Layout config | one key per page in `fallback/layouts.json` (and `config-product/src/<portal>/layouts/<key>.json`) | `OperationsShipments.ShipmentsLayout.Configuration` |
| Package name | `@product/<folder>` (modules: `@product/<module>-module`) | `@product/operations-shipments-module` |

## Component folder
```
components/<name>/
  bootstrap.ts                    exports <NAME>_COMPONENT
  <name>.component.tsx            React component
  <name>.configuration.tsx        table/card/field config (read by the renderers)
  <name>.datasource.ts            data access (uses @product/http)
  <name>.translations.json        labels (also used as table headers)
```

## Rules
- Import UI only from `@product/shared-components`, never from `@mui/*` (ESLint enforces it). Component configuration options (field types, status colours) are documented in [packages/shared-components/README.md](../packages/shared-components/README.md).
- Use `@product/logger` instead of `console.*`; use `@product/http` for requests.
- Use `@product/*` aliases, not relative paths across packages.
- Modules never import modules. Share through `shared` packages or the routes.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:` …).

## shared-components layers
`theme` ← `base` ← `components` ← `renderers`: a layer only imports the ones before it, and only `base/` and `theme/` may import MUI. One folder per component (`<name>.tsx`, `<name>.types.ts`, `index.ts`). See the package README for where a new component goes.
