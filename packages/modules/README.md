# Business modules

One package per module: `packages/modules/<module>/` (e.g. `operations-shipments`).

```
<module>/
├── src/
│   ├── lib/components/<name>/   bootstrap.ts, <name>.configuration.ts, <name>.types.ts, <name>.datasource.ts, <name>.translations.json
│   └── index.ts                 exports `<Module>Module = { title, description, exports[] }`
├── package.json                 name: @product/<module>-module
└── project.json
```

Namespace comes from the module folder name (`operations-shipments` → `OperationsShipments`), never from the portal.
Components are added gradually.
