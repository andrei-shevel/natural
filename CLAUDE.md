# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A shared React design system (primitives, blocks, design tokens, Sass mixins) consumed as a **source package**: it ships raw `.ts`/`.tsx`/`.scss` with no build step. The consuming app's bundler compiles it (Vite works out of the box; Next.js/webpack consumers must add `transpilePackages: ['natural']`). Storybook is the dev environment; there is no test suite in this repo.

## Commands

```sh
pnpm install
pnpm typecheck        # tsc -b — the only check; run it after changes
pnpm storybook        # dev server on http://localhost:6006
pnpm build-storybook  # static build → storybook-static/ (gitignored)
npx prettier --write .   # formatting (.prettierrc: single quotes, 100 cols)
```

## Architecture

Public API is defined by `package.json#exports`:

- `natural` → `src/index.ts` — barrel re-exporting all components
- `natural/icons` → `src/icons.ts` — re-exports all of `lucide-react` so consumers never depend on it directly
- `natural/tokens` → `src/tokens/index.scss` — global CSS custom properties + reset
- `natural/mixins` → `src/mixins/_index.scss` — Sass mixins (`focus-ring`, `truncate`, `line-clamp`, `sr-only`)

Components live in two tiers, each component in its own directory with `Component.tsx`, `Component.module.scss`, and an `index.ts` re-export:

- `src/primitives/` — interactive building blocks (Button, Input, Dialog, Menu, Popover, Tooltip), built on Radix UI. Compound components (Dialog, Menu, Popover, Tooltip) are exported as namespace objects wrapping the Radix parts (`Dialog.Root`, `Dialog.Content`, …).
- `src/blocks/` — small presentational pieces (Icon, Tag, Avatar, Kbd, Spinner) with no Radix dependency.

New components must be added to the `src/index.ts` barrel to be public.

Each component has a colocated `Component.stories.tsx` (CSF3, typechecked by `tsc -b`). Stories are not part of the public API — never in the barrel. Storybook config lives in `.storybook/`; `preview.ts` loads the tokens and provides a light/dark toolbar toggle that sets `data-theme`, mirroring how consuming apps force a theme. New components should get a stories file.

### Token system (two layers — this is the core invariant)

1. **Primitives** (`src/tokens/primitives.scss`) — raw values: `--color-stone-500`, `--font-size-xl`, `--space-3`, `--radius-sm`, `--duration-base`, …
2. **Semantics** (`src/tokens/semantics.scss`) — role aliases: `--bg`, `--surface`, `--text`, `--text-muted`, `--accent`, `--danger`, `--border`, `--shadow-md`, semantic typography (`--text-display-*`, …)

Component styles reference **semantic tokens only, never primitives** — dark mode works by reassigning the semantic layer (via `prefers-color-scheme`, overridable with `data-theme="dark|light"` on the root element); primitives never change. Load order in `src/tokens/index.scss` matters: primitives → semantics → reset.

## Conventions

- Styles are SCSS modules; class composition uses `clsx` (imported as `cx`). Variant/size props map to classes like `styles[`variant-${variant}`]`.
- Components use `forwardRef`, accept and merge `className`, and spread `...rest` onto the underlying element. Button supports `asChild` via `@radix-ui/react-slot`.
- Per-component sizing knobs are local CSS custom properties (e.g. `--button-h`) set in the base class and overridden by size classes.
- TypeScript is strict with `verbatimModuleSyntax` and `erasableSyntaxOnly` — use `import type` for types and avoid TS-only runtime syntax (e.g. enums, parameter properties).
- `react`, `react-dom`, and `sass` are peer dependencies — do not add them (or their APIs' alternatives) as regular dependencies.
