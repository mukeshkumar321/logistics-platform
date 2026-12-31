# @product/shared-components

The shared UI layer. Modules import from `@product/shared-components` only — never from `@mui/*`.

## Layers (a layer only imports the ones before it — enforced by ESLint)

```
src/lib/
  theme/        ThemeProvider, brands, fonts, corner radius, status palette       (may import MUI)
  base/         thin wrappers over MUI: Button, Card, Chip, Table, Text, TextField, Container, Section, IconBadge, AutoGrid  (may import MUI)
  components/   shared composed pieces built from base/: StatusBadge              (no MUI)
  renderers/    config-driven: TableRenderer, CardRenderer (+ common/ types & formatting)  (no MUI)
```

Each component has its own folder: `<name>.tsx`, `<name>.types.ts`, `index.ts` (add `<name>.spec.tsx` / stories when test tooling is set up).

### Where does a new component go?

| It is…                                                                           | Put it in                                                                |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| a plain control that just restyles/wraps MUI (TextField, Dialog, Chip)           | `base/`                                                                  |
| built from base pieces + our rules/palette (StatusBadge, PageHeader, EmptyState) | `components/`                                                            |
| rendered from a configuration object (FormRenderer, ListRenderer)                | `renderers/`                                                             |
| used by one module only                                                          | that module's `components/` — promote here when a second module needs it |

## Field config (shared by both renderers)

```ts
{ field: 'premium', type: 'currency', currency: 'USD', header?: 'Premium' }
{ field: 'status',  type: 'status',   statusMap: { Active: 'green', Expired: 'red' } }
```

Types: `string` (default) · `number` · `currency` · `date` · `dateTime` · `boolean` · `status`.
Status colours: `green red orange yellow purple blue forest neutral`.
Header/label text comes from the component's translations (`translations[field]`), then `header`, then the field name.

## Theme

`ThemeProvider` is mounted once in each app's `_app.tsx`. Brand / font / corner come from
`NEXT_PUBLIC_THEME_BRAND|FONT|CORNER`. Add a brand in `theme/themes.ts`.
