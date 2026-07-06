# natural

Shared React design system: primitives, blocks, design tokens, and Sass mixins.

This is a **source package** — it ships raw `.ts`/`.tsx`/`.scss` with no build step.
The consuming app's bundler compiles it. This works out of the box with **Vite**;
webpack/Next.js consumers need to opt the package into transpilation (e.g.
`transpilePackages: ['natural']`).

## Install

As a git dependency:

```sh
pnpm add "github:<org>/natural"
```

Requirements in the consuming app:

- `react` / `react-dom` ^19 (peer dependencies)
- `sass` (peer dependency — needed to compile the `.scss`; `sass-embedded` also works)

### Next.js / webpack

Vite consumers need no extra config. Next.js (and other webpack-based setups) don't
compile TypeScript/SCSS inside `node_modules` by default, so opt this package in via
`transpilePackages` in `next.config.ts`:

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['natural'],
};

export default nextConfig;
```

## Setup

Import the tokens **once**, globally (e.g. in your app entry):

```ts
import 'natural/tokens';
```

This loads, in order: primitive tokens → semantic tokens → base reset.
The order matters — semantics alias primitives, and the reset references semantics.

## Usage

### Components

```tsx
import { Button, Input, Dialog, Menu, Popover, Tooltip } from 'natural';
import { Icon, Tag, Avatar, Kbd, Spinner } from 'natural';
```

- `src/primitives/` — interactive building blocks (Button, Input, Dialog, Menu, Popover, Tooltip), built on Radix UI.
- `src/blocks/` — small presentational pieces (Icon, Tag, Avatar, Kbd, Spinner).

### Icons

Re-exports all of `lucide-react`, so consumers don't depend on it directly
(and the icon version stays consistent across apps):

```tsx
import { Search, Settings } from 'natural/icons';

<Icon icon={Search} />;
```

### Tokens in your own styles

Components reference **semantic** tokens only (`--bg`, `--surface`, `--text`,
`--text-muted`, `--accent`, `--danger`, `--border`, `--shadow-md`, …), which alias raw
primitives (`--color-stone-500`, `--font-size-xl`, …). Do the same in app code —
never use primitives directly, so theming keeps working.

### Mixins

```scss
@use 'natural/mixins' as m;

.myThing {
  @include m.focus-ring;
  @include m.truncate;
}
```

## Theming

Dark mode follows the OS (`prefers-color-scheme`) by default. Force a theme by
setting `data-theme` on the root element:

```html
<html data-theme="dark">
  <!-- or data-theme="light" to force light even when the OS prefers dark -->
</html>
```

Only the semantic layer is reassigned in dark mode — primitives never change.

## Development

```sh
pnpm install
pnpm typecheck
```
