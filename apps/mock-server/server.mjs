// Temporary mock backend (JSON Server). Replace with the real NestJS + MongoDB API later — keep the same URLs.
//   GET /health
//   GET /config/:portal[?locale=en] -> { routes, layouts, configurations, translations } override entries (portals merge them over the config bundled in code)
//                               source: MongoDB when MONGO_URI is set (seeded by config-product `yarn seed`),
//                               otherwise the JSON files of the sibling config-product repo (CONFIG_REPO_DIR)
//   /shipments, /trackingEvents -> JSON Server REST (filter, _sort, _order, _limit …); data lives in memory, resets on restart
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsonServer from 'json-server';
import { MongoClient } from 'mongodb';

const here = dirname(fileURLToPath(import.meta.url));
const configRepo = resolve(process.env.CONFIG_REPO_DIR ?? join(here, '..', '..', '..', 'config-product', 'src'));
// Configurations variant folder on top of `productOob` (same switch as config-product's seed): OVERRIDE_TYPE, default `overrides`.
const overrideType = (process.env.OVERRIDE_TYPE ?? 'default').trim().toLowerCase();
const variant = overrideType === 'default' || overrideType === '' ? 'overrides' : overrideType;
const mongoUri = process.env.MONGO_URI;
const mongoDb = process.env.MONGO_DB ?? 'product_config';
let mongo;
const getDb = async () => (mongo ??= new MongoClient(mongoUri, { serverSelectionTimeoutMS: 3000 }).connect()).then((c) => c.db(mongoDb));

const fromMongo = async (portal, locale) => {
  const db = await getDb();
  const out = {};
  for (const kind of ['routes', 'layouts', 'configurations', 'translations']) {
    const docs = await db.collection(kind).find(kind === 'translations' ? { portal, locale } : { portal }).toArray();
    out[kind] = Object.fromEntries(docs.map((d) => [d.namespace, d.value]));
  }
  return out;
};

const fromFiles = (portal, locale) => {
  const readFolder = (dir) =>
    existsSync(dir)
      ? Object.fromEntries(readdirSync(dir).filter((n) => n.endsWith('.json')).map((n) => [n.replace(/\.json$/, ''), readJson(join(dir, n))]))
      : {};
  const root = join(configRepo, portal);
  return {
    routes: readFolder(join(root, 'routes')),
    layouts: readFolder(join(root, 'layouts')),
    configurations: { ...readFolder(join(root, 'configurations', 'productOob')), ...readFolder(join(root, 'configurations', variant)) },
    translations: readFolder(join(root, 'translations', locale)),
  };
};
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const server = jsonServer.create();
server.use(jsonServer.defaults({ logger: true })); // includes CORS

server.get('/health', (_req, res) => res.json({ status: 'ok' }));

server.get('/config/:portal', async (req, res) => {
  const { portal } = req.params;
  if (!/^[a-z][a-z0-9-]*$/.test(portal)) return res.status(400).json({ error: 'invalid portal name' });
  try {
    const q = req.query.locale;
    const locale = typeof q === 'string' && /^[A-Za-z-]{2,10}$/.test(q) ? q : 'en';
    const config = mongoUri ? await fromMongo(portal, locale) : fromFiles(portal, locale);
    if (!Object.keys(config.routes).length && !Object.keys(config.layouts).length) {
      return res.status(404).json({ error: `no config for portal "${portal}"` });
    }
    res.json(config);
  } catch (e) {
    mongo = undefined;
    res.status(503).json({ error: `config source unavailable: ${e.message}` });
  }
});

const data = {
  shipments: readJson(join(here, 'data', 'shipments.json')),
  trackingEvents: readJson(join(here, 'data', 'tracking-events.json')),
};
server.use(jsonServer.router(data));

const port = Number(process.env.PORT ?? 5050);
console.log(mongoUri ? `Config source: MongoDB (${mongoDb})` : `Config source: files in ${configRepo} (configurations variant: ${variant})`);
server.listen(port, () => console.log(`Mock server on http://localhost:${port}`));
