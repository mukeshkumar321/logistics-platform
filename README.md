# Product — Multi-tenant Logistics & Shipment Portal

A configuration-driven, multi-portal web platform for logistics. Staff manage shipments, fleet and
drivers in the **Operations portal**; customers track shipments in the **Customer portal**. Both
portals are built from shared modules, renderers and a theme system, so new screens and new brands
are mostly configuration, not new code.

> **Status:** foundation / skeleton. The monorepo, routing, theming and shared UI layer work end to end.
> Business components (shipment list, tracking page, …) are being added one module at a time — see
> [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech stack

| Area     | Choice                                                                     |
| -------- | -------------------------------------------------------------------------- |
| Monorepo | Nx + Yarn workspaces                                                       |
| Frontend | Next.js 15 (pages router), React 18, TypeScript                            |
| UI       | MUI behind our own `@product/shared-components` (modules never import MUI) |
| Quality  | ESLint with Nx module-boundary rules, Jest, Prettier, Conventional Commits |
| Planned  | NestJS + MongoDB backend, NextAuth + roles, live tracking, CI, Docker      |

## Key ideas

- **Dynamic routing.** `pages/[[...slug]].tsx` catches every URL. The portal registry matches it to a
  route in the portal's configuration and renders that route's layout — pages are not files.
- **Config over code.** Each portal's routes and layouts are JSON bundled in code (`packages/configurations/<portal>/src/lib/fallback/`) and can be overridden at runtime from MongoDB, whose source is the sibling repo `config-product` (like `config-life` for `code-life`). A screen is a route + a layout listing component ids.
- **Config-driven renderers.** `TableRenderer` and `CardRenderer` render from a component's
  configuration (field types: string, number, currency, date, status, …), so a new list screen is
  mostly a config object.
- **One theme entry point.** `ThemeProvider` in `_app.tsx`; brand, font and corner radius come from env vars.
- **Enforced boundaries.** Every project is tagged `type:*` / `scope:*`; ESLint blocks forbidden imports
  (e.g. a module importing another module, or customer code importing operations code).

## Repository layout

```
apps/
  operations-portal/        staff portal (dispatchers, fleet, warehouse)      :4200
  customer-portal/          public landing page (/) + customer portal (tracking, invoices, support)   :4201
  mock-server/              temporary backend (JSON Server) — data + GET /config/:portal      :5050
packages/
  configurations/
    operations/             routes + layouts + module registration for the operations portal
    customer/               same for the customer portal
    shared/                 helpers used by every configuration package
  modules/
    shared/                 Shared — sidebar (brand, navigation, user menu) and route progress bar, used by every portal
    operations-shipments/   OperationsShipments — shipment screens (staff)
    operations-dispatch/    OperationsDispatch — assign drivers/vehicles (skeleton)
    operations-fleet/       OperationsFleet — drivers, vehicles (skeleton)
    operations-customers/   OperationsCustomers — customer accounts (skeleton)
    operations-dashboard/   OperationsDashboard — operational summary (skeleton)
    operations-administration/ OperationsAdministration — users, roles, tenant settings (skeleton)
    operations-notifications/  OperationsNotifications — preferences, delivery history (skeleton)
    operations-reports/     OperationsReports — reporting (skeleton)
    customer-tracking/      CustomerTracking — tracking screens (customers)
    landing-home/           LandingHome — header, hero, stats, features, how-it-works, public tracking, footer
  contracts/                shared API types (Shipment, TrackingEvent…) — backend and UI both use them
  portal-sdk/               types + runtime (registry, router) — stub for now
  shared-components/        MUI wrappers, TableRenderer, CardRenderer, ThemeProvider
  http/  logger/  utils/    framework-free shared libraries
docs/                       architecture, conventions, adding a module, roadmap
```

## Getting started

Requirements: Node >= 24 (see `.nvmrc`) and Yarn 1.

```powershell
yarn install
Copy-Item apps/operations-portal/.env.example apps/operations-portal/.env
Copy-Item apps/customer-portal/.env.example apps/customer-portal/.env
yarn operations-portal:serve     # http://localhost:4200/shipments
yarn customer-portal:serve       # http://localhost:4201/  (public landing page)   and /tracking
```

> Adding a path alias to `tsconfig.base.json` (new module/package) needs a dev-server restart.
> Do not add `"baseUrl"` (deprecated in TS 6); `paths` entries resolve relative to that file.

## Commands

| Command                                                       | What it does                                                |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| `yarn operations-portal:serve` / `yarn customer-portal:serve` | Start a portal in dev mode                                  |
| `yarn operations-portal:build` / `yarn customer-portal:build` | Production build                                            |
| `yarn mock-server`                                            | Start the mock backend on :5050 (JSON Server)               |
| `yarn typecheck`                                              | TypeScript check for both portals                           |
| `yarn test`                                                   | Jest specs (SDK, utils, operations shell)                   |
| `yarn lint`                                                   | ESLint through Nx (includes module-boundary rules)          |
| `yarn format`                                                 | Prettier                                                    |
| `yarn nx reset`                                               | Clear the Nx cache if lint or the project graph looks stale |

## Configuration (per portal `.env`)

| Variable                                                               | Purpose                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CONFIGURATION`                                                        | Which configuration package the portal uses (`operations` / `customer`)                                                                                                                                                      |
| `NEXT_PUBLIC_CUSTOMER_PORTAL_URL`, `NEXT_PUBLIC_OPERATIONS_PORTAL_URL` | Customer portal (landing page): where the login buttons point                                                                                                                                                                |
| `NEXT_PUBLIC_BACKEND_URL`                                              | Backend base URL (used by `@product/http` datasources and the config API), e.g. `http://localhost:5050`                                                                                                                      |
| `CONFIG_SOURCE`                                                        | `api` = on every request fetch `GET <backend>/config/<portal>` and let it override the bundled config key by key (routes, layouts, translation strings). Unset = bundled only. If the API is down the bundled config is used |
| `PATH_BASED`, `PATH_BASED_PREFIX`                                      | Serve the portal under a path prefix                                                                                                                                                                                         |
| `NEXT_PUBLIC_THEME_BRAND`                                              | `default` \| `forest` \| `sapphire` (add brands in `shared-components/src/lib/theme/themes.ts`)                                                                                                                              |
| `NEXT_PUBLIC_THEME_FONT`                                               | `system` \| `poppins` \| `serif` \| `mono`                                                                                                                                                                                   |
| `NEXT_PUBLIC_THEME_CORNER`                                             | `sharp` \| `rounded` \| `pill`                                                                                                                                                                                               |

## Backend and runtime config

- **Mock backend** — `yarn mock-server` starts [JSON Server](https://github.com/typicode/json-server) on :5050 with seed data (`apps/mock-server/data`). Same URLs the real NestJS + MongoDB API will expose later. See `apps/mock-server/README.md`.
- **Config repo** — `../config-product` (sibling folder) holds JSON per portal: `routes/`, `layouts/` and `translations/<locale>/`. `yarn seed` there loads it into MongoDB; the backend serves it at `GET /config/<portal>`. **Code is the base, Mongo overrides**: an entry in Mongo replaces the bundled one with the same id; everything else stays as bundled. See `config-product/README.md`.
- **Mock server config source** — MongoDB when `MONGO_URI` is set (`MONGO_DB` default `product_config`), otherwise it reads the `config-product` files directly (so you can try overrides without a database).
- Try it: `yarn mock-server`, run the customer portal with `CONFIG_SOURCE=api NEXT_PUBLIC_BACKEND_URL=http://localhost:5050`, then add `config-product/src/customer/translations/en/Core.Portal.json` containing `{ "notFoundTitle": "Oops" }` and open an unknown URL. Client variants are folders under `config-product/src/<portal>/configurations/` chosen with `OVERRIDE_TYPE` (see its README).

## Adding a module or component

Follow the checklist in [docs/ADDING-A-MODULE.md](docs/ADDING-A-MODULE.md). In short: create the module
package, add a component folder, add the path alias, register the module in the portal configuration,
then add a layout and a route.

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — how a screen appears, dependency rules, multi-tenancy
- [Conventions](docs/CONVENTIONS.md) — naming, component folder shape, rules
- [Adding a module](docs/ADDING-A-MODULE.md) — step-by-step checklist
- [Roadmap](docs/ROADMAP.md) — what is built and what comes next
- Package READMEs: `packages/shared-components`, `packages/modules`, `packages/http`, `packages/logger`, `packages/utils`

## Troubleshooting

- **Renaming or moving a folder fails with "Permission denied" (Windows):** close editors, test watchers (e.g. a Jest extension) and dev servers that watch the folder, then retry.
- **Lint says projects have no tags / stale graph:** run `yarn nx reset`.
- **`Can't resolve '@product/...'`:** restart the dev server after adding an alias, and make sure the `paths` entry in `tsconfig.base.json` points to a real file (no `baseUrl` needed).
