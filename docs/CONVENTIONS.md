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
  bootstrap.ts                    the ONLY file that wires things: id, component, defaults (configuration, translations, datasource)
  <name>.component.tsx            React component — uses hooks, imports none of its own config/translation/datasource files
  <name>.configuration.tsx        configuration value (+ its TypeScript type): everything a client may want to change
  <name>.translations.json        every visible string (+ <name>.translations.<locale>.json per language)
  <name>.datasource.ts            data access (uses @product/http); registered as the component's datasource
```

## Plug and play
A component is wired **by id**, never by imports. Inside a component:
```tsx
const t = useTranslations();                       // bundled strings < locale file < override from config-product
const { items } = useConfiguration<Config>();      // bundled value, deep-merged with the override
const { data } = useFetch<Shipment[], Query>(q);   // or useMutation() for button-driven calls (SWR under the hood)
const run = useActionRunner();                     // run(action): navigate | external | event | logout
```
Rules of thumb: no user-visible text, path, colour, icon or id in the component — they are translations or configuration. Link to routes by **route id** (`useRouteHref`), never by path. Items that do something carry an `action` object. Items can have `position` and `permissions`. Components talk to each other only through events (`publish` / `subscribe`) or by placing one another with `<Slot element={…} />`.

## Rules
- Import UI only from `@product/shared-components`, never from `@mui/*` (ESLint enforces it). Component configuration options (field types, status colours) are documented in [packages/shared-components/README.md](../packages/shared-components/README.md).
- Write modern TypeScript: strict, no `any`, function components with hooks, small single-purpose files.
- Every feature ships with specs for its behaviour (`yarn test`); keep `yarn typecheck` and `yarn lint` clean.
- Use `@product/logger` instead of `console.*`; use `@product/http` for requests.
- Use `@product/*` aliases, not relative paths across packages.
- Modules never import modules. Share through `shared` packages or the routes.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:` …).

## shared-components layers
`theme` ← `base` ← `components` ← `renderers`: a layer only imports the ones before it, and only `base/` and `theme/` may import MUI. One folder per component (`<name>.tsx`, `<name>.types.ts`, `index.ts`). See the package README for where a new component goes.
