# Roadmap

## Done

- Nx + Yarn monorepo with two portals (`operations-portal`, `customer-portal`) on a catch-all dynamic route.
- Configuration packages per portal (`configurations/`, `services.ts`; routes and layouts are bundled JSON in `fallback/`) and the portal registry that renders a route's layout.
- Shared UI layer: MUI wrappers, `TableRenderer`, `CardRenderer`, and one `ThemeProvider` (brand / font / corner via env).
- Module skeletons: `operations-shipments` (`/shipments`) and `customer-tracking` (`/tracking`) — registered, routed, no components yet.
- Public landing page at `/` in the customer portal (`landing-home` module): header, hero, stats, features, how-it-works, public tracking box (via the mock API) and footer; responsive.
- Shared libraries: `@product/http`, `@product/logger`, `@product/utils`.
- Quality gates: Nx `type:*` / `scope:*` tags with ESLint module-boundary rules, typecheck and lint scripts.
- Plug-and-play runtime (component scope hooks, datasource layer with SWR, action runner, events, permissions, route-id navigation) and a fully config-driven shell: header elements, user menu, collapsible sidebar. Specs: `yarn test` (SDK, utils, sidebar) and `yarn test` in config-product.
- Shell in the shared module (`Shared.*`): one collapsible sidebar (brand on top, navigation, account menu at the bottom) and the route progress bar; each portal's items come from `config-product`, bundled into the portal and overridable from MongoDB. No top header.
- Operations module skeletons (empty, registered): dispatch, fleet, customers, dashboard, administration, notifications, reports. Built one by one, in the order of the delivery phases.
- Mock backend (`apps/mock-server`, JSON Server), shared `@product/contracts`, and runtime config overrides (routes, layouts, translations) from MongoDB via the sibling `config-product` repo (`CONFIG_SOURCE=api`), merged over the bundled config.
- Docs: architecture, conventions, adding-a-module checklist.

## Next (in order)

1. Shipment list + detail (operations), tracking page (customer) — built one component at a time.
2. NestJS + MongoDB backend replacing mock datasources.
3. Auth (NextAuth) and roles: dispatcher, admin, customer; route guards + per-field permissions.
4. Routes/layouts served from the database instead of the configuration packages.
5. Live tracking (WebSockets/polling), map + timeline.
6. Tests (Jest + Playwright), CI pipeline, Docker Compose.
