const { names } = require('@nx/devkit');

const pascal = (s) => names(s).className; // shipments-list -> ShipmentsList
const constant = (s) => names(s).constantName; // shipments-list -> SHIPMENTS_LIST
const title = (s) =>
  s
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
/** Escape text placed inside a single-quoted TypeScript string literal. */
const esc = (s) =>
  String(s)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/[\r\n]+/g, ' ');
const KEBAB = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

/** Insert `line` after the last top-level import of `source`. */
const addImport = (source, line) => {
  if (source.includes(line)) return source;
  const imports = [...source.matchAll(/^import[\s\S]*?;$/gm)];
  const at = imports.length
    ? imports[imports.length - 1].index + imports[imports.length - 1][0].length
    : 0;
  return `${source.slice(0, at)}\n${line}${source.slice(at)}`;
};

/** Append `item` to the array following `marker` (e.g. `exports: [`). */
const addToArray = (source, marker, item) => {
  const start = source.indexOf(marker);
  if (start < 0) throw new Error(`"${marker}" not found`);
  const open = start + marker.length;
  const close = source.indexOf(']', open);
  const body = source.slice(open, close);
  if (new RegExp(`\\b${item}\\b`).test(body)) return source;
  const items = body.trim().replace(/,$/, '');
  return `${source.slice(0, open)}${items ? `${items}, ` : ''}${item}${source.slice(close)}`;
};

module.exports = { pascal, constant, title, esc, KEBAB, addImport, addToArray };
