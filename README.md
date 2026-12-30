# Product — Multi-tenant Logistics & Shipment Portal

A configuration-driven, multi-portal web platform for logistics. Staff manage shipments, fleet and
drivers in the **Operations portal**; customers track shipments in the **Customer portal**. Both
portals are built from shared modules, renderers and a theme system, so new screens and new brands
are mostly configuration, not new code.

> **Status:** foundation / skeleton. The monorepo, routing, theming and shared UI layer work end to end.
> Business components (shipment list, tracking page, …) are being added one module at a time — see
> [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech stack

| Area | Choice |
|---|---|
| Monorepo | Nx + Yarn workspaces |
| Frontend | Next.js 15 (pages router), React 18, TypeScript |
| UI | MUI behind our own `@product/shared-components` (modules never import MUI) |
| Quality | ESLint with Nx module-boundary rules, Jest, Prettier, Conventional Commits |
| Planned | NestJS + MongoDB backend, NextAuth + roles, live tracking, CI, Docker |

## Key ideas

- **Dynamic routing.** `pages/[[...slug]].tsx` catches every URL. The portal registry matches it to a
  route in the portal's configuration and renders that route's layout — pages are not files.
- **Config over code.** Each portal has a configuration package (`routes.ts`, `layouts/`,
  `configurations/`). A screen is a route + a layout listing component ids.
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
  customer-portal/          customer portal (tracking, invoices, support)     :4201
packages/
  configurations/
    operations/             routes + layouts + module registration for the operations portal
    customer/               same for the customer portal
    shared/                 helpers used by every configuration package
  modules/
    operations-shipments/   OperationsShipments — shipment screens (staff)
    customer-tracking/      CustomerTracking — tracking screens (customers)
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
yarn customer-portal:serve       # http://localhost:4201/tracking
```

> Adding a path alias to `tsconfig.base.json` (new module/package) needs a dev-server restart.
> Keep `"baseUrl": "."` in that file.

## Commands

| Command | What it does |
|---|---|
| `yarn operations-portal:serve` / `yarn customer-portal:serve` | Start a portal in dev mode |
| `yarn operations-portal:build` / `yarn customer-portal:build` | Production build |
| `yarn typecheck` | TypeScript check for both portals |
| `yarn lint` | ESLint through Nx (includes module-boundary rules) |
| `yarn format` | Prettier |
| `yarn nx reset` | Clear the Nx cache if lint or the project graph looks stale |

## Configuration (per portal `.env`)

| Variable | Purpose |
|---|---|
| `CONFIGURATION` | Which configuration package the portal uses (`operations` / `customer`) |
| `NEXT_PUBLIC_BACKEND_URL` | Backend base URL (used by `@product/http` datasources) |
| `PATH_BASED`, `PATH_BASED_PREFIX` | Serve the portal under a path prefix |
| `NEXT_PUBLIC_THEME_BRAND` | `default` \| `forest` \| `sapphire` (add brands in `shared-components/src/lib/theme/themes.ts`) |
| `NEXT_PUBLIC_THEME_FONT` | `system` \| `poppins` \| `serif` \| `mono` |
| `NEXT_PUBLIC_THEME_CORNER` | `sharp` \| `rounded` \| `pill` |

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
- **`Can't resolve '@product/...'`:** restart the dev server after adding an alias, and keep `"baseUrl": "."` in `tsconfig.base.json`.
