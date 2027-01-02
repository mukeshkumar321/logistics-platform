# Conventions

## Names

| Thing            | Rule                                                                                               | Example                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Module folder    | `<portal>-<domain>` kebab-case                                                                     | `operations-shipments`                                                        |
| Namespace        | PascalCase of the **module folder** (never the portal config)                                      | `OperationsShipments`                                                         |
| Component folder | kebab-case                                                                                         | `shipments-list/`                                                             |
| Component id     | `<Namespace>.<Name>.Component`                                                                     | `OperationsShipments.ShipmentsList.Component`                                 |
| Constants        | upper-snake of the component folder + `_COMPONENT` / `_CONFIGURATION`                              | `shipments-list` → `SHIPMENTS_LIST_COMPONENT`, `SHIPMENTS_LIST_CONFIGURATION` |
| Route id         | `<Namespace>.<Feature>.Route`                                                                      | `OperationsShipments.Shipments.Route`                                         |
| Layout key       | `<Namespace>.<Feature>Layout.Configuration`                                                        | `OperationsShipments.ShipmentsLayout.Configuration`                           |
| Layout config    | one key per page in `fallback/layouts.json` (and `config-product/src/<portal>/layouts/<key>.json`) | `OperationsShipments.ShipmentsLayout.Configuration`                           |
| Package name     | `@product/<folder>` (modules: `@product/<module>-module`)                                          | `@product/operations-shipments-module`                                        |

## Component folder

```
src/lib/components/<name>/
  bootstrap.ts                    the ONLY file that wires things (shape below)
  <name>.component.tsx            React component — uses hooks, imports none of its own config/translation/datasource files
  <name>.configuration.ts         the value only, annotated with its type: `export const <name>FallbackConfig: <Name>Configuration = { … }`
  <name>.types.ts                 `<Name>Configuration` and any related types — never declared inline in the component
  <name>.translations.json        every visible string (+ <name>.translations.<locale>.json per language)
  <name>.datasource.ts            data access (uses @product/http); registered as the component's datasource
```

### bootstrap.ts shape

Separate named exports, as in code-life; the component's `defaults` point at them:

```ts
export const X_CONFIGURATION: ConfigurationExportModel = { type: 'CONFIGURATION', id: '<Ns>.<Name>.Configuration', displayName: '…', value: xFallbackConfig };
export const X_DATASOURCE: DatasourceExportModel = { type: 'DATASOURCE', id: '<Ns>.<Name>.Datasource', value: xDatasource }; // only if it loads data
export const X_TRANSLATIONS: TranslationExportModel = { type: 'TRANSLATION', id: '<Ns>.<Name>.Translations', value: { fallback: json, 'de-de': deJson } };
export const X_COMPONENT: ComponentExportModel = { type: 'COMPONENT', id: '<Ns>.<Name>.Component', component: X, defaults: { configuration: X_CONFIGURATION, datasource: X_DATASOURCE, translation: X_TRANSLATIONS } };
```

Only `X_COMPONENT` goes into the module's `exports`. Omit `datasource` from `defaults` when the component does not load data. Simple components can also omit configuration when none is needed.

## Plug and play

A component is wired **by id**, never by imports. Inside a component:

```tsx
export function Items({ id }: ComponentProps) {
  // the runtime passes the component scope id
  const t = useTranslations(id); // bundled strings < locale file < override from config-product
  const { configuration } = useConfiguration<ItemsConfiguration>(id); // type from ./items.types; bundled value, deep-merged with the override
  const { data } = useFetch<Shipment[], Query>(id, q); // or useMutation(id) for button-driven calls (SWR under the hood)
  const run = useActionRunner(); // run(action): navigate | external | event | logout
}
```

Every scoped hook takes the `id` prop, like code-life's `useConfiguration(id)`; it throws if the id is not the component being rendered.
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

## Styling

- MUI `styled()` with Emotion is the only styling system. No SCSS, CSS Modules or styled-components.
- Visual values (colours, spacing, typography, radii, breakpoints) come from the theme tokens, never hard-coded colours or arbitrary pixel sizes.
- Structured styles live in a colocated `<name>.styles.ts`; small, simple adjustments can stay in `sx`.
- `base/` components own primitive styling and interaction states (hover, focus, active, disabled). `components/` own reusable component layouts. `renderers/` compose shared components.
- Modules stay CSS-free. If a module needs a new visual capability, add a typed prop to the right shared component.
- Filter custom styling props with `shouldForwardProp`, and keep excluding `ownerState`, `theme`, `sx` and `as` alongside them so they never reach the DOM. See [nav-link.styles.ts](../packages/shared-components/src/lib/base/nav-link/nav-link.styles.ts).
- Apps wire Emotion server rendering through `@mui/material-nextjs/v15-pagesRouter` in `_app.tsx` and `_document.tsx`; ESLint allows that one import in those four files only.
