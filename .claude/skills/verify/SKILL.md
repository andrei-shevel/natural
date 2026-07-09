---
name: verify
description: How to verify component changes in this repo by driving Storybook with Playwright.
---

# Verifying changes in `natural`

The only runtime surface is Storybook (no app, no tests). Recipe:

1. Start the dev server in the background: `pnpm storybook --ci` (port 6006, ~10s to boot; probe with `curl -s -o /dev/null -w '%{http_code}' http://localhost:6006/`).
2. Drive a story directly via the iframe URL — no need to automate the Storybook manager UI:
   `http://localhost:6006/iframe.html?id=<kebab-title>--<kebab-story>&viewMode=story`
   e.g. `primitives-tree--file-structure` for `title: 'Primitives/Tree'`, `export const FileStructure`.
3. Playwright is not a repo dependency, but a cached npx install works — require it by absolute path in a node script:
   `require('/Users/shevvy/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')` (verify with `npx --no-install playwright --version`; browsers are cached in `~/Library/Caches/ms-playwright`).
4. Dark theme: `document.documentElement.setAttribute('data-theme', 'dark')` inside the iframe page mirrors the toolbar toggle.
5. Screenshot + interact through roles/ARIA attributes; component roots/items expose `data-*` attributes for stable selectors.

Gotchas: run `pnpm typecheck` separately for CI parity (stories are typechecked too); kill the background storybook process when done.
