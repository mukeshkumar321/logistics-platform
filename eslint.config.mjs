import nx from '@nx/eslint-plugin';
import tseslint from 'typescript-eslint';

/**
 * Module boundaries. Every project carries one `type:*` and one `scope:*` tag in its project.json.
 *   type:app     -> type:config, type:sdk, type:shared
 *   type:config  -> type:module, type:config, type:sdk, type:shared
 *   type:module  -> type:sdk, type:shared          (modules never import other modules — use pubsub/routes)
 *   type:sdk     -> type:shared
 *   type:shared  -> type:shared
 *   scope:<portal> -> same scope or scope:shared   (operations / customer code never import each other)
 */

const noMui = {
  group: ['@mui/*', '@emotion/*'],
  message:
    'UI libraries are only used inside shared-components/base and /theme. Import from @product/shared-components instead.',
};
const restrict = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns: patterns }],
});
const layer = (dir) =>
  `packages/shared-components/src/lib/${dir}/**/*.{ts,tsx}`;

/**
 * shared-components layers:  theme <- base <- components <- renderers   (a layer only imports the ones to its left)
 * Only base/ and theme/ may import MUI.
 */
const layerRules = [
  { files: ['**/*.ts', '**/*.tsx'], rules: restrict(noMui) },
  {
    files: [layer('base')],
    rules: restrict({
      group: [
        '../../components',
        '../../components/**',
        '../../renderers',
        '../../renderers/**',
      ],
      message:
        'base/ is the lowest layer: it cannot import components/ or renderers/.',
    }),
  },
  {
    files: [layer('theme')],
    rules: restrict({
      group: [
        '../base',
        '../base/**',
        '../components',
        '../components/**',
        '../renderers',
        '../renderers/**',
      ],
      message: 'theme/ cannot import other layers.',
    }),
  },
  {
    files: [layer('components')],
    rules: restrict(noMui, {
      group: ['../../renderers', '../../renderers/**'],
      message: 'components/ cannot import renderers/.',
    }),
  },
  { files: [layer('renderers')], rules: restrict(noMui) },
  {
    // Emotion SSR wiring: the only MUI import apps may have, in exactly these files.
    files: [
      'apps/operations-portal/pages/_app.tsx',
      'apps/operations-portal/pages/_document.tsx',
      'apps/customer-portal/pages/_app.tsx',
      'apps/customer-portal/pages/_document.tsx',
    ],
    rules: restrict(
      { ...noMui, group: [...noMui.group, '!@mui/material-nextjs'] },
      {
        message: noMui.message,
        regex: '^@mui/material-nextjs(?!/v15-pagesRouter$)',
      },
    ),
  },
];

export default [
  {
    ignores: [
      '**/dist',
      '**/.next',
      '**/node_modules',
      '**/*.tsbuildinfo',
      '**/next-env.d.ts',
      '**/next.config.js',
      'jest.preset.js',
    ],
  },
  ...tseslint.configs.recommended,
  { plugins: { '@nx': nx } },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: false,
          allow: [],
          depConstraints: [
            {
              sourceTag: 'type:app',
              onlyDependOnLibsWithTags: [
                'type:config',
                'type:sdk',
                'type:shared',
              ],
            },
            {
              sourceTag: 'type:config',
              onlyDependOnLibsWithTags: [
                'type:module',
                'type:config',
                'type:sdk',
                'type:shared',
              ],
            },
            {
              sourceTag: 'type:module',
              onlyDependOnLibsWithTags: ['type:sdk', 'type:shared'],
            },
            {
              sourceTag: 'type:sdk',
              onlyDependOnLibsWithTags: ['type:shared'],
            },
            {
              sourceTag: 'type:shared',
              onlyDependOnLibsWithTags: ['type:shared'],
            },
            {
              sourceTag: 'scope:operations',
              onlyDependOnLibsWithTags: ['scope:operations', 'scope:shared'],
            },
            {
              sourceTag: 'scope:customer',
              onlyDependOnLibsWithTags: ['scope:customer', 'scope:shared'],
            },
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
          ],
        },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  ...layerRules,
  {
    // Nx loads local generator plugins with require(), so they must stay CommonJS.
    files: ['tools/**/*.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'no-console': 'off',
    },
  },
];
