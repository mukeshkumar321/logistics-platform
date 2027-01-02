const {
  formatFiles,
  generateFiles,
  joinPathFragments,
  updateJson,
} = require('@nx/devkit');
const path = require('node:path');
const { pascal, title, esc, KEBAB, addImport, addToArray } = require('../lib');

module.exports = async function moduleGenerator(tree, options) {
  const { portal, name } = options;
  if (!KEBAB.test(name)) throw new Error(`name "${name}" must be kebab-case`);
  const folder = `${portal}-${name}`;
  const namespace = pascal(folder);
  const root = joinPathFragments('packages/modules', folder);
  if (tree.exists(root)) throw new Error(`${root} already exists`);

  const description = options.description ?? `${title(name)} for ${portal}`;
  generateFiles(tree, path.join(__dirname, 'files'), root, {
    folder,
    namespace,
    scope: portal,
    title: title(folder),
    description,
    descriptionTs: esc(description),
    tmpl: '',
  });

  const alias = `@product/${folder}-module`;
  updateJson(tree, 'tsconfig.base.json', (json) => {
    json.compilerOptions.paths[alias] = [`./${root}/src/index.ts`];
    return json;
  });

  const registry = `packages/configurations/${portal}/src/lib/configurations/configurations.ts`;
  const moduleConst = `${namespace}Module`;
  tree.write(
    registry,
    addToArray(
      addImport(
        tree.read(registry, 'utf8'),
        `import { ${moduleConst} } from '${alias}';`,
      ),
      'modules: AppModuleModel[] = [',
      moduleConst,
    ),
  );

  await formatFiles(tree);
  return () =>
    console.log(
      `\nModule ${namespace} created in ${root} and registered in the ${portal} configuration package.\n` +
        `Next: nx g ./tools/product-generators:component --module=${folder} --name=<component>\n` +
        `Restart the dev server (the new path alias is read at startup).`,
    );
};
module.exports.default = module.exports;
