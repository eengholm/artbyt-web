# AGENTS.md

ArtByT Web — photography portfolio + shop for Tim Bylander. Next.js 16 (App Router) app lives in this folder; the git root is one level up (`/Users/emilengholm/Projects/artbyt-web`).

## Toolchain & environment quirks

- **Node PATH quirk**: the default `node`/`yarn` on PATH fails with "bad CPU type in executable" (stale x86_64 install under nvm v24). Prepend the working ARM node before any yarn/node command:
  ```bash
  export PATH="$HOME/.nvm/versions/node/v26.10.0/bin:$PATH"
  ```
  Then `node -v` → v26.10.0 and `yarn -v` → 4.18.0.
- **Yarn 4 only** (`nodeLinker: node-modules`, `enableScripts: true` in `.yarnrc.yml`). Never use npm. Yarn 4 has **no** `yarn outdated` command — use `yarn deps-outdated` instead.
- Keep the `resolutions` entry `"trim": ">=0.0.3"` in `package.json` — it overrides a transitive dependency deliberately.
- Known install peer warnings (leave untouched): react 19.3.0 vs `decap-cms-app` peers; missing `vite` peer for `@tailwindcss/vite`.

## Commands

| Command | Purpose |
| --- | --- |
| `yarn dev` | Dev server (`next dev --webpack`) |
| `yarn build` | Production build |
| `yarn typecheck` | `tsc --noEmit` |
| `yarn lint` | `eslint .` (flat config; `next lint` was removed in Next 16) |
| `yarn check` | typecheck + lint |
| `yarn verify` | check + build — **run this before declaring work done** |
| `yarn dev-doctor` | Read-only env/sanity check; reports env var key names only |
| `yarn deps-outdated` | Lists deps whose latest versions fall outside current semver ranges |

## Secrets

`.env.local` holds Stripe, Gelato and OAuth credentials. **Never read, print, echo, or commit its values.** The only key names that should ever appear anywhere:

`OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`, `NEXT_PUBLIC_SITE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `GELATO_API_KEY`, `SHOP_ENABLED` (optional — `"true"` enables the shop; shop pages, checkout and nav are hidden when absent)

When debugging env problems use `yarn dev-doctor` — it reports presence/absence only.

## Layout

```
src/app/(site)/        # Public pages: home, about, portfolio, projects, shop, cart/success, legal
src/app/(site)/admin   # Decap CMS admin (protected)
src/app/api/           # Route handlers: auth/callback, checkout, webhooks/stripe, withdrawals
src/app/_components/   # layout/ projects/ seo/ shop/ ui/ shared/
src/lib/               # Server-side helpers (Stripe, Gelato, content loading)
content/               # Markdown managed via Decap CMS (projects, settings)
public/assets/         # Static images/uploads
scripts/               # dev-doctor.mjs, deps-outdated.mjs (read-only helpers)
```

## Conventions

- ESLint flat config (`eslint.config.mjs`) imports `eslint-config-next/core-web-vitals` directly. `eslint` is pinned to `^9.39.5` — **do not upgrade to ESLint 10**: it is incompatible with `eslint-plugin-react` 7.37.5. `eslint-config-next` must stay version-aligned with `next` (both 16.5.3).
- Tailwind CSS 4 via `@tailwindcss/postcss`; `tailwind.config.ts` is legacy drift (see Known issues) — don't rely on it.
- Cart state uses `useSyncExternalStore` (`src/app/_components/shop/cart-context.tsx`) with a module-level store and a stable `EMPTY_CART` snapshot for SSR — keep the public API unchanged when editing.
- Stripe checkout + webhooks are security-sensitive; never loosen signature verification or expose secret keys client-side.
- Content pages read Markdown from `content/` with `gray-matter` + `remark`.

## Known issues / accepted state

- Lint passes with 0 errors and 2 accepted warnings: admin page `window.location.href` (no `@next/next/no-page-custom-font`-style issue fix yet) and a portfolio `<img>` (use `next/image` as follow-up).
- `@types/node` pinned to `25` while runtime is Node 26 — intentional until types catch up.
- Docs `DECAP_CMS_SETUP.md` / `SHOP_SETUP.md` may be stale; verify against code before trusting.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
