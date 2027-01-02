# mock-server

Temporary backend built on [JSON Server](https://github.com/typicode/json-server) 0.17. The real NestJS + MongoDB API replaces it later; keep the URLs the same.

```
yarn mock-server        # http://localhost:5050
```

Settings come from `apps/mock-server/.env` (copy `.env.example`): `MONGO_URI` and `MONGO_DB` make it serve the config from MongoDB (seeded by `config-product`); leave them out to read the `config-product` files directly.

| URL                             | What                                                                                                                                                                                                                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /health`                   | liveness                                                                                                                                                                                                                                                                                         |
| `GET /config/:portal?locale=en` | `{ routes, layouts, configurations, translations }` override entries: from MongoDB when `MONGO_URI` is set (seeded by `config-product`), else read from the `config-product/src` files on every request (`CONFIG_REPO_DIR` to change the path; `OVERRIDE_TYPE` picks the configurations variant) |
| `GET /public/shipments/:reference` | public tracking lookup for the landing page: only reference, status, origin, destination, planned delivery and the latest event (404 when unknown) |
| `/shipments`, `/trackingEvents` | REST over `data/*.json` (in memory, resets on restart; types in `@product/contracts`)                                                                                                                                                                                                            |

Example: `/shipments?reference=SHP-1001`, `/trackingEvents?shipmentId=shp-1&_sort=occurredAt&_order=desc&_limit=1`.
