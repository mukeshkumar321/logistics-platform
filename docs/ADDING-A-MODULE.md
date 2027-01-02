# Adding a module (checklist)

Pick the portal first — it decides the folder prefix, the scope tag and which configuration package you edit.

|                       | Operations portal                     | Customer portal                     |
| --------------------- | ------------------------------------- | ----------------------------------- |
| Module folder         | `operations-<domain>`                 | `customer-<domain>`                 |
| Tags (`project.json`) | `["type:module", "scope:operations"]` | `["type:module", "scope:customer"]` |
| Configuration package | `packages/configurations/operations`  | `packages/configurations/customer`  |
| Namespace example     | `OperationsFleet`                     | `CustomerInvoices`                  |

The public landing page is the `landing-home` module registered in the customer portal (`scope:customer`); its routes (`/`) are in the customer config with `navigation: false` / `fullWidth: true` route props.

## Generators (steps 1-5 and the component files)

```
yarn g:module    --portal=operations --name=fleet          # steps 1, 2, 3 and 5
yarn g:component --module=operations-fleet --name=vehicles-list --kind=data   # step 4
yarn g:component --module=operations-fleet --name=banner [--config]            # simple component
```

- `module` creates the package files, `src/index.ts`, the path alias and the registration in the portal's configuration package.
- `component --kind=simple` (default) creates `bootstrap.ts`, the component and its translations; `--config` adds the configuration and types files. The generator adds the component to the module's `exports`.
- `component --kind=data` shows the shared empty-state card when there are no rows or loading fails (icon and optional button from the `emptyState` block of its configuration, texts from its translations), and also creates `<name>.datasource.ts` (`--resource=shipments`, `--contract=Shipment` from `@product/contracts`), the configuration and types, a table rendered with `TableRenderer` via `useFetch`, and a spec.
- Add `--dry-run` to the generator command to preview changes. For data components, set `--resource` and `--contract` when the defaults (`shipments` and `Shipment`) do not match the endpoint and exported contract. Steps 6-8 (layout, route, restart) stay manual, because they span the `config-product` repo. The generator code is in `tools/product-generators`.

Walkthrough example: `operations-fleet` with a `vehicles-list` component. For the customer portal, replace
`operations` with `customer` (e.g. `customer-invoices`) and edit the customer configuration package instead.

1. **Module package** — `packages/modules/operations-fleet/`. Copy `package.json`, `project.json`, `tsconfig.json`, `jest.config.ts` from an existing module and rename; set the tags from the table above.
2. **Module entry** — `src/index.ts` exports `OperationsFleetModule: AppModuleModel = { id: 'OperationsFleet', title, description, exports: [...] }`.
3. **Path alias** — in `tsconfig.base.json` add `"@product/operations-fleet-module": ["./packages/modules/operations-fleet/src/index.ts"]`.
4. **Component** — create `src/lib/components/vehicles-list/` (see [CONVENTIONS](CONVENTIONS.md)): `bootstrap.ts` exports `X_CONFIGURATION`, `X_TRANSLATIONS`, `X_DATASOURCE` (if it loads data) and `X_COMPONENT` with `defaults` pointing at them; `x.configuration.ts` holds only the value; the component reads them with `useConfiguration` / `useTranslations` / `useFetch`. Add `VEHICLES_LIST_COMPONENT` to the module's `exports`.
5. **Register** — add the module to `modules` in `packages/configurations/<portal>/src/lib/configurations/configurations.ts`.
6. **Layout** — add the layout key `OperationsFleet.FleetLayout.Configuration` (elements naming component ids) to the bundled `fallback/layouts.json` of the portal's configuration package, and as `src/operations/layouts/<key>.json` in `config-product` (then `yarn sync-fallback` there keeps them identical).
7. **Route** — same for `OperationsFleet.Fleet.Route` (`path: "/fleet"`): `fallback/routes.json` and `config-product/src/operations/routes/<id>.json`, and add it to `root.children`.
8. **Restart the dev server** (the new path alias is only read at startup) and open `/fleet`.
9. **Check** — `yarn lint` and `yarn typecheck`.

A module only imports from `@product/portal-sdk` and shared packages — never from another module (ESLint enforces this).
For a second component in an existing module, generate it with step 4 and add it to the appropriate layout in step 6. Update the route in step 7 only if a new page is needed. Restart after adding a path alias, and run the checks in step 9.
