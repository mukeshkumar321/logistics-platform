import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsonServer from 'json-server';
import { MongoClient } from 'mongodb';

const here = dirname(fileURLToPath(import.meta.url));
const configRepo = resolve(
  process.env.CONFIG_REPO_DIR ??
    join(here, '..', '..', '..', 'config-product', 'src'),
);
const overrideType = (process.env.OVERRIDE_TYPE ?? 'default')
  .trim()
  .toLowerCase();
const variant =
  overrideType === 'default' || overrideType === ''
    ? 'overrides'
    : overrideType;
const mongoUri = process.env.MONGO_URI;
const mongoDb = process.env.MONGO_DB ?? 'product_config';
let mongo;
const getDb = async () =>
  (mongo ??= new MongoClient(mongoUri, {
    serverSelectionTimeoutMS: 3000,
  }).connect()).then((c) => c.db(mongoDb));

const fromMongo = async (portal, locale) => {
  const db = await getDb();
  const out = {};
  for (const kind of ['routes', 'layouts', 'configurations', 'translations']) {
    const docs = await db
      .collection(kind)
      .find(kind === 'translations' ? { portal, locale } : { portal })
      .toArray();
    out[kind] = Object.fromEntries(docs.map((d) => [d.namespace, d.value]));
  }
  return out;
};

const fromFiles = (portal, locale) => {
  const readFolder = (dir) =>
    existsSync(dir)
      ? Object.fromEntries(
          readdirSync(dir)
            .filter((n) => n.endsWith('.json'))
            .map((n) => [n.replace(/\.json$/, ''), readJson(join(dir, n))]),
        )
      : {};
  const root = join(configRepo, portal);
  return {
    routes: readFolder(join(root, 'routes')),
    layouts: readFolder(join(root, 'layouts')),
    configurations: {
      ...readFolder(join(root, 'configurations', 'productOob')),
      ...readFolder(join(root, 'configurations', variant)),
    },
    translations: readFolder(join(root, 'translations', locale)),
  };
};
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const server = jsonServer.create();
server.use(jsonServer.defaults({ logger: true }));

server.get('/health', (_req, res) => res.json({ status: 'ok' }));

server.get('/config/:portal', async (req, res) => {
  const { portal } = req.params;
  if (!/^[a-z][a-z0-9-]*$/.test(portal))
    return res.status(400).json({ error: 'invalid portal name' });
  try {
    const q = req.query.locale;
    const locale =
      typeof q === 'string' && /^[A-Za-z-]{2,10}$/.test(q) ? q : 'en';
    const config = mongoUri
      ? await fromMongo(portal, locale)
      : fromFiles(portal, locale);
    if (
      !Object.keys(config.routes).length &&
      !Object.keys(config.layouts).length
    ) {
      return res
        .status(404)
        .json({ error: `no config for portal "${portal}"` });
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
// Public tracking lookup for the landing page: only the fields a visitor may see.
// (The REST routes below return whole records and are for the portals, behind auth
// in the real API.)
server.get('/public/shipments/:reference', (req, res) => {
  const reference = String(req.params.reference).trim().toUpperCase();
  if (!/^[A-Z0-9-]{3,40}$/.test(reference))
    return res.status(400).json({ error: 'invalid reference' });
  const shipment = data.shipments.find((s) => s.reference === reference);
  if (!shipment) return res.status(404).json({ error: 'not found' });
  const latest = data.trackingEvents
    .filter((e) => e.shipmentId === shipment.id)
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))[0];
  res.json({
    reference: shipment.reference,
    status: shipment.status,
    origin: shipment.origin,
    destination: shipment.destination,
    plannedDelivery: shipment.plannedDelivery,
    latest: latest && {
      status: latest.status,
      location: latest.location,
      notes: latest.notes,
    },
  });
});

server.use(jsonServer.router(data));

const port = Number(process.env.PORT ?? 5050);
console.log(
  mongoUri
    ? `Config source: MongoDB (${mongoDb})`
    : `Config source: files in ${configRepo} (configurations variant: ${variant})`,
);
server.listen(port, () =>
  console.log(`Mock server on http://localhost:${port}`),
);
