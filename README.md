# product

Nx + Yarn monorepo, same structure as code-life. Routes and layouts are configuration-driven
(`pages/[[...slug]].tsx` catch-all), selected per portal via `CONFIGURATION=<portal>`.

```
apps/agent-portal, apps/customer-portal      Next.js apps (catch-all route + portal-registry)
packages/configurations/{agent,customer}     routes.ts, layouts/, configurations/, services.ts
packages/configurations/shared               shared config helpers
packages/modules/                            business modules (empty — components added gradually)
packages/portal-sdk/                         types + runtime stub
```

`yarn install`, copy `apps/<portal>/.env.example` to `.env`, then `yarn agent-portal:serve` (4200) / `yarn customer-portal:serve` (4201).
