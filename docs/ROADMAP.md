# Roadmap

## Done
- Nx + Yarn monorepo with two portals (`operations-portal`, `customer-portal`) on a catch-all dynamic route.
- Configuration packages per portal (`routes.ts`, `layouts/`, `configurations/`) and the portal registry that renders a route's layout.
- Shared UI layer: MUI wrappers, `TableRenderer`, `CardRenderer`, and one `ThemeProvider` (brand / font / corner via env).
- Module skeletons: `operations-shipments` (`/shipments`) and `customer-tracking` (`/tracking`) — registered, routed, no components yet.
- Shared libraries: `@product/http`, `@product/logger`, `@product/utils`.
- Quality gates: Nx `type:*` / `scope:*` tags with ESLint module-boundary rules, typecheck and lint scripts.
- Docs: architecture, conventions, adding-a-module checklist.

## Next (in order)
1. Shipment list + detail (operations), tracking page (customer) — built one component at a time.
2. NestJS + MongoDB backend replacing mock datasources.
3. Auth (NextAuth) and roles: dispatcher, admin, customer; route guards + per-field permissions.
4. Routes/layouts served from the database instead of the configuration packages.
5. Live tracking (WebSockets/polling), map + timeline.
6. Tests (Jest + Playwright), CI pipeline, Docker Compose.
