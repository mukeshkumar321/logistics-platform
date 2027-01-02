const { createTreeWithEmptyWorkspace } = require('@nx/devkit/testing');
const moduleGenerator = require('./module');
const componentGenerator = require('./component');

// formatFiles warns when an optional formatter is missing; keep test output clean.
beforeAll(() =>
  jest.spyOn(console, 'warn').mockImplementation(() => undefined),
);

const REGISTRY =
  'packages/configurations/operations/src/lib/configurations/configurations.ts';

const seed = () => {
  const tree = createTreeWithEmptyWorkspace();
  tree.write(
    REGISTRY,
    `import type { AppModuleModel } from '@product/portal-sdk';
import { SharedModule } from '@product/shared-module';

export const modules: AppModuleModel[] = [
  SharedModule,
];
`,
  );
  tree.write(
    'packages/contracts/src/index.ts',
    'export type Shipment = { id: string };\n',
  );
  return tree;
};
const read = (tree, p) => tree.read(p, 'utf8');

describe('module generator', () => {
  it('creates the package, alias and registration', async () => {
    const tree = seed();
    await moduleGenerator(tree, { portal: 'operations', name: 'fleet' });
    const root = 'packages/modules/operations-fleet';
    for (const f of [
      'package.json',
      'project.json',
      'tsconfig.json',
      'jest.config.ts',
      'README.md',
      'src/index.ts',
    ])
      expect(tree.exists(`${root}/${f}`)).toBe(true);
    expect(read(tree, `${root}/project.json`)).toContain('"scope:operations"');
    expect(
      JSON.parse(read(tree, 'tsconfig.base.json')).compilerOptions.paths[
        '@product/operations-fleet-module'
      ],
    ).toEqual(['./packages/modules/operations-fleet/src/index.ts']);
    const registry = read(tree, REGISTRY);
    expect(registry).toContain(
      "import { OperationsFleetModule } from '@product/operations-fleet-module';",
    );
    expect(registry).toMatch(/SharedModule,\s*OperationsFleetModule/);
  });

  it('escapes quotes in the description', async () => {
    const tree = seed();
    await moduleGenerator(tree, {
      portal: 'operations',
      name: 'fleet',
      description: "Fleet's vehicles",
    });
    const index = read(tree, 'packages/modules/operations-fleet/src/index.ts');
    expect(index).toContain("Fleet\\'s vehicles");
    expect(read(tree, 'packages/modules/operations-fleet/README.md')).toContain(
      "Fleet's vehicles",
    );
  });

  it('refuses bad names and existing modules', async () => {
    const tree = seed();
    await expect(
      moduleGenerator(tree, { portal: 'operations', name: 'Bad Name' }),
    ).rejects.toThrow('kebab-case');
    await moduleGenerator(tree, { portal: 'operations', name: 'fleet' });
    await expect(
      moduleGenerator(tree, { portal: 'operations', name: 'fleet' }),
    ).rejects.toThrow('already exists');
  });
});

describe('component generator', () => {
  const setup = async () => {
    const tree = seed();
    await moduleGenerator(tree, { portal: 'operations', name: 'fleet' });
    return tree;
  };
  const dir = 'packages/modules/operations-fleet/src/lib/components';

  it('simple: only bootstrap, component and translations', async () => {
    const tree = await setup();
    await componentGenerator(tree, {
      module: 'operations-fleet',
      name: 'banner',
    });
    const files = tree.children(`${dir}/banner`).sort();
    expect(files).toEqual([
      'banner.component.tsx',
      'banner.translations.json',
      'bootstrap.ts',
    ]);
    const index = read(tree, 'packages/modules/operations-fleet/src/index.ts');
    expect(index).toContain("from './lib/components/banner/bootstrap'");
    expect(index).toContain('exports: [BANNER_COMPONENT]');
    expect(read(tree, `${dir}/banner/bootstrap.ts`)).toContain(
      "id: 'OperationsFleet.Banner.Component'",
    );
  });

  it('simple with --config adds configuration and types', async () => {
    const tree = await setup();
    await componentGenerator(tree, {
      module: 'operations-fleet',
      name: 'banner',
      config: true,
    });
    expect(tree.children(`${dir}/banner`)).toEqual(
      expect.arrayContaining(['banner.configuration.ts', 'banner.types.ts']),
    );
    expect(tree.exists(`${dir}/banner/banner.datasource.ts`)).toBe(false);
  });

  it('data: datasource, configuration, types and spec', async () => {
    const tree = await setup();
    await componentGenerator(tree, {
      module: 'operations-fleet',
      name: 'vehicles-list',
      kind: 'data',
    });
    const files = tree.children(`${dir}/vehicles-list`);
    expect(files).toEqual(
      expect.arrayContaining([
        'vehicles-list.datasource.ts',
        'vehicles-list.configuration.ts',
        'vehicles-list.types.ts',
        'vehicles-list.component.spec.tsx',
      ]),
    );
    expect(read(tree, `${dir}/vehicles-list/bootstrap.ts`)).toContain(
      'VEHICLES_LIST_DATASOURCE',
    );
    // empty and error states, driven by the `emptyState` configuration
    const component = read(
      tree,
      `${dir}/vehicles-list/vehicles-list.component.tsx`,
    );
    expect(component).toContain('<EmptyState');
    expect(component).toContain('emptyState?.noData');
    expect(component).toContain('emptyState?.error');
    expect(
      read(tree, `${dir}/vehicles-list/vehicles-list.translations.json`),
    ).toContain('noDataTitle');
  });

  it('adds a second component without losing the first', async () => {
    const tree = await setup();
    await componentGenerator(tree, { module: 'operations-fleet', name: 'a' });
    await componentGenerator(tree, { module: 'operations-fleet', name: 'b' });
    expect(
      read(tree, 'packages/modules/operations-fleet/src/index.ts'),
    ).toMatch(/exports: \[A_COMPONENT, B_COMPONENT\]/);
  });

  it('rejects an unknown contract, a missing module and a duplicate', async () => {
    const tree = await setup();
    await expect(
      componentGenerator(tree, {
        module: 'operations-fleet',
        name: 'x',
        kind: 'data',
        contract: 'Nope',
      }),
    ).rejects.toThrow('not exported by @product/contracts');
    await expect(
      componentGenerator(tree, { module: 'operations-nope', name: 'x' }),
    ).rejects.toThrow('create the module first');
    await componentGenerator(tree, { module: 'operations-fleet', name: 'x' });
    await expect(
      componentGenerator(tree, { module: 'operations-fleet', name: 'x' }),
    ).rejects.toThrow('already exists');
  });
});
