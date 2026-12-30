# Architecture

Multi-tenant logistics & shipment platform. Two portals share one set of modules, renderers and runtime.

```
apps/                         one Next.js app per portal (thin: catch-all route + portal-registry)
  operations-portal/            staff: dispatchers, fleet, warehouse
  customer-portal/              customers: track shipments, invoices, support
packages/
  portal-sdk/                 types + runtime (registry, router) — stub today
  shared-components/          the ONLY place that imports MUI — layered: theme / base / components / renderers
  configurations/<portal>/    routes.ts + layouts/ + configurations/ + services.ts per portal
  configurations/shared/      helpers every configuration package uses
  modules/<module>/           business modules (components, datasources, translations)
  http/ logger/ utils/        framework-free shared libraries
docs/                         you are here
```

## How a screen appears
1. `pages/[[...slug]].tsx` catches every URL and hands it to the registry's `PortalRenderer`.
2. The renderer matches the URL to a segment in the portal's `routes.ts`.
3. The segment points at a layout (`layouts/<domain>.ts`) — a list of elements, each naming a component id.
4. Component ids (`<Namespace>.<Name>.Component`) are exported by modules and registered in the portal's `configurations/configurations.ts`.

Routes and layouts live in the configuration packages today; the plan is to serve them from MongoDB through a NestJS API (see ROADMAP).

## Dependency rules (enforced by ESLint)
| Type | May depend on |
|---|---|
| `type:app` | config, sdk, shared |
| `type:config` | module, config, sdk, shared |
| `type:module` | sdk, shared — **never another module** |
| `type:sdk` | shared |
| `type:shared` | shared |

`scope:operations` and `scope:customer` code never import each other; both may use `scope:shared`.
Each project declares one `type:*` and one `scope:*` tag in its `project.json`.

## Multi-tenancy / branding
Theme is chosen per deployment through `NEXT_PUBLIC_THEME_BRAND|FONT|CORNER`; add a brand in
`shared-components/src/lib/theme/themes.ts`. Tenant-specific routes/layouts come from the configuration selected by `CONFIGURATION=<portal>`.
