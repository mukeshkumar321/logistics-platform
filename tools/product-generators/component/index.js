const { formatFiles, generateFiles, joinPathFragments } = require('@nx/devkit');
const path = require('node:path');
const {
  pascal,
  constant,
  title,
  KEBAB,
  addImport,
  addToArray,
} = require('../lib');

module.exports = async function componentGenerator(tree, options) {
  const { module: moduleFolder, name, kind = 'simple' } = options;
  if (!KEBAB.test(name)) throw new Error(`name "${name}" must be kebab-case`);
  const data = kind === 'data';
  const config = data || options.config === true;

  const moduleRoot = joinPathFragments('packages/modules', moduleFolder);
  const indexPath = joinPathFragments(moduleRoot, 'src/index.ts');
  if (!tree.exists(indexPath))
    throw new Error(
      `${indexPath} not found; create the module first (nx g ./tools/product-generators:module)`,
    );
  const target = joinPathFragments(moduleRoot, 'src/lib/components', name);
  if (tree.exists(target)) throw new Error(`${target} already exists`);

  const resource = options.resource ?? 'shipments';
  const contract = options.contract ?? 'Shipment';
  if (data) {
    if (!/^[A-Za-z][A-Za-z0-9/_-]*$/.test(resource))
      throw new Error(`resource "${resource}" is not a valid URL path segment`);
    const contracts = 'packages/contracts/src/index.ts';
    if (
      tree.exists(contracts) &&
      !new RegExp(
        `export\\s+(type|interface|class|const|enum)\\s+${contract}\\b`,
      ).test(tree.read(contracts, 'utf8'))
    )
      throw new Error(`"${contract}" is not exported by @product/contracts`);
  }

  const namespace = pascal(moduleFolder);
  const className = pascal(name);
  const upper = constant(name);
  const camel = className[0].toLowerCase() + className.slice(1);

  generateFiles(tree, path.join(__dirname, 'files'), target, {
    name,
    className,
    camel,
    upper,
    namespace,
    title: title(name),
    data,
    config,
    resource,
    contract,
    tmpl: '',
  });
  // Files only some components need.
  if (!config) {
    tree.delete(joinPathFragments(target, `${name}.configuration.ts`));
    tree.delete(joinPathFragments(target, `${name}.types.ts`));
  }
  if (!data) {
    tree.delete(joinPathFragments(target, `${name}.datasource.ts`));
    tree.delete(joinPathFragments(target, `${name}.component.spec.tsx`));
  }

  const constName = `${upper}_COMPONENT`;
  tree.write(
    indexPath,
    addToArray(
      addImport(
        tree.read(indexPath, 'utf8'),
        `import { ${constName} } from './lib/components/${name}/bootstrap';`,
      ),
      'exports: [',
      constName,
    ),
  );

  await formatFiles(tree);
  return () =>
    console.log(
      `\nComponent ${namespace}.${className}.Component (${kind}) created in ${target}.\n` +
        `Next: put it in a layout (fallback/layouts.json + config-product/src/<portal>/layouts/<key>.json),\n` +
        `and add a route when it is a page. See docs/ADDING-A-MODULE.md steps 6-7.`,
    );
};
module.exports.default = module.exports;
