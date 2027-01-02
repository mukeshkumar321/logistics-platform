# Architecture

Multi-tenant logistics & shipment platform. Two portals (the customer portal also serves the public landing page) share one set of modules, renderers and runtime.

```
apps/                         one Next.js app per portal (thin: catch-all route + portal-registry)
  operations-portal/            staff: dispatchers, fleet, warehouse
  customer-portal/              customers: track shipments, invoices, support
packages/
  portal-sdk/                 types + runtime (registry, router) — stub today
  shared-components/          the ONLY place that imports MUI — layered: theme / base / components / renderers
  configurations/<portal>/    bundled routes/layouts (fallback/*.json) + configurations/ + services.ts per portal
  configurations/shared/      helpers every configuration package uses
  modules/<module>/           business modules (components, datasources, translations)
  http/ logger/ utils/        framework-free shared libraries
docs/                         you are here
```

## How a screen appears

1. `pages/[[...slug]].tsx` catches every URL and hands it to the registry's `PortalRenderer`.
2. The renderer matches the URL to a segment in the portal's `routes.ts`.
3. The segment points at a layout (layouts, bundled or from Mongo) — a list of elements, each naming a component id.
4. Component ids (`<Namespace>.<Name>.Component`) are exported by modules and registered in the portal's `configurations/configurations.ts`.

Routes and layouts live in the configuration packages today; the plan is to serve them from MongoDB through a NestJS API (see ROADMAP).

## Runtime config and backend

Routes, layouts and translation strings are JSON. The base is bundled in code (config packages' `fallback/*.json`; component `*.translations.json`). The sibling repo `config-product` is seeded into MongoDB and the backend serves it at `/config/<portal>`. Each page's `getServerSideProps` calls `loadPortalConfig(portal, bundled)`: with `CONFIG_SOURCE=api` the Mongo entries override the bundled ones key by key; if the API is down the bundled config is used. `PortalRenderer` renders the merged config; each component is rendered inside its own scope and reads strings, configuration and its datasource through hooks (see Plug and play in CONVENTIONS). The backend is the JSON Server mock today (`apps/mock-server`), the NestJS + MongoDB API later; both share types from `@product/contracts`.

## What portal-sdk is responsible for

The runtime only (the UI kit is `shared-components`, business screens are modules): module registry and `PortalRenderer`; component scope hooks (`useTranslations`, `useConfiguration`, `useFetch`/`useMutation`); route-id helpers (`useRouteHref`, `useCurrentRoute`); the action runner; events; permissions; document title and not-found handling; `loadPortalConfig` (server side). Planned, as in code-life: auth, breadcrumbs, server-side dependency resolver, richer layouts.

## Seeing the config in the browser

In development (never in production builds) the runtime prints a `PAGE PROPS` object to the browser console on every page load and route change, in the same shape as code-life: `router` (matched route, pathname, query, route ids), `dependencies` (every component placed on the page by layout element id, with its component, configuration, datasource and translation ids), `configuration` (the page and shell layouts plus each component's resolved configuration: default merged with the backend override), `translations` (`fallback`, one entry per locale, and the backend `overrides`), `locale`, `permissions` and `unauthorized`. The same object is kept in `window.__PORTAL__`.
In development (never in production builds) the runtime prints the page's config to the browser console on every page load and route change, and keeps it in `window.__PORTAL__`: the matched route, the page and shell layouts, all routes and layouts, the overrides received from the config backend, and what the code registered (components, datasources, default configurations and translations). In `CONFIG_SOURCE=api` mode the same overrides are also visible as `__NEXT_DATA__.props.pageProps.portalConfig`.

## App shell

A portal's shell is configuration too. The root layout (`Core.CoreLayout.Configuration`) can contain an `Outlet` element — the place where the matched route's page renders. Operations uses it with no top header: a progress bar, then a row layout of sidebar + Outlet (`Shared.BodyLayout.Configuration`). The sidebar, brand, user menu and progress bar are `Shared.*` components, so any portal can use them; the defaults in the code are neutral and each portal supplies its own items through configuration (`config-product` → `yarn sync-fallback` → bundled in the portal, overridable from MongoDB). Layouts accept `direction: "row"`, `grow` and `fullHeight`. A portal whose root layout has no Outlet (customer, for now) gets a simple top menu built from its routes. The sidebar places the components listed in its `top` (brand) and `bottom` (user menu) configuration — each its own component with its own configuration — and tells them whether it is collapsed. Sidebar items are `{ key, position, icon, target (route id), action, permissions }` plus options (`collapsible`, `collapsedByDefault`, `collapsedOnRoutes`). Nothing in the shell is hard-coded, so a client changes it from `config-product`.

## Dependency rules (enforced by ESLint)

| Type          | May depend on                          |
| ------------- | -------------------------------------- |
| `type:app`    | config, sdk, shared                    |
| `type:config` | module, config, sdk, shared            |
| `type:module` | sdk, shared — **never another module** |
| `type:sdk`    | shared                                 |
| `type:shared` | shared                                 |

`scope:operations` and `scope:customer` code never import each other; all may use `scope:shared`.
Each project declares one `type:*` and one `scope:*` tag in its `project.json`.

## Multi-tenancy / branding

Branding and every size (text scale, icon sizes, sidebar/drawer/content widths, spacing unit, breakpoints, radius, weights, opacities, motion) are **design tokens**. The code defaults in `shared-components/src/lib/theme/tokens.ts` follow market standards (Material Design, Tailwind, Bootstrap); each can be overridden from `config-product` (`Core.Theme.Configuration`, per portal) with no rebuild. Tenant-specific routes/layouts come from the configuration selected by `CONFIGURATION=<portal>`.
