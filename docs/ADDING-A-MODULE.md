# Adding a module (checklist)

Pick the portal first — it decides the folder prefix, the scope tag and which configuration package you edit.

| | Operations portal | Customer portal |
|---|---|---|
| Module folder | `operations-<domain>` | `customer-<domain>` |
| Tags (`project.json`) | `["type:module", "scope:operations"]` | `["type:module", "scope:customer"]` |
| Configuration package | `packages/configurations/operations` | `packages/configurations/customer` |
| Namespace example | `OperationsFleet` | `CustomerInvoices` |

Walkthrough example: `operations-fleet` with a `vehicles-list` component. For the customer portal, replace
`operations` with `customer` (e.g. `customer-invoices`) and edit the customer configuration package instead.

1. **Module package** — `packages/modules/operations-fleet/`. Copy `package.json`, `project.json`, `tsconfig.json`, `jest.config.ts` from an existing module and rename; set the tags from the table above.
2. **Module entry** — `src/index.ts` exports `OperationsFleetModule: AppModuleModel = { id: 'OperationsFleet', title, description, exports: [...] }`.
3. **Path alias** — in `tsconfig.base.json` add `"@product/operations-fleet-module": ["./packages/modules/operations-fleet/src/index.ts"]`.
4. **Component** — create `src/lib/components/vehicles-list/` (see [CONVENTIONS](CONVENTIONS.md)) and add `VEHICLES_LIST_COMPONENT` to the module's `exports`.
5. **Register** — add the module to `modules` in `packages/configurations/<portal>/src/lib/configurations/configurations.ts`.
6. **Layout** — `layouts/fleet.ts` with key `OperationsFleet.FleetLayout.Configuration`; import it and spread it in `layouts/index.ts`.
7. **Route** — add `OperationsFleet.Fleet.Route` (`path: '/fleet'`) to `routes.ts` and to `root.children`.
8. **Restart the dev server** (the new path alias is only read at startup) and open `/fleet`.
9. **Check** — `yarn lint` and `yarn typecheck`.

A module only imports from `@product/portal-sdk` and shared packages — never from another module (ESLint enforces this).
For a second component in an existing module, only steps 4, 6 and 7 apply (add it to the module's `exports` and the existing layout).
