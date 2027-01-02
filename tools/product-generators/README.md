# product-generators

Local Nx plugin (plain CommonJS, no build). See `docs/ADDING-A-MODULE.md` for usage.

- `module/` — package files, `src/index.ts`, `tsconfig.base.json` alias, registration in `packages/configurations/<portal>`.
- `component/` — `simple` (bootstrap, component, translations; `--config` adds configuration + types) or `data` (+ datasource, configuration, types, spec; table via `TableRenderer` and `useFetch`).

Templates live in `<generator>/files/`. Naming follows `docs/CONVENTIONS.md`.
