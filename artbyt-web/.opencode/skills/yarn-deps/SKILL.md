---
name: yarn-deps
description: Yarn 4 dependency management for this repo — safe/unsafe upgrade paths, blocked upgrades, lockfile and resolutions rules. Use when updating, auditing, or debugging dependencies.
---

# Yarn 4 dependency rules

## Environment

- Always run yarn through the ARM node: prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH first.
- Yarn 4.18.0, `nodeLinker: node-modules`. Never npm.

## Commands

- `yarn deps-outdated` — report only; Yarn 4 has no `yarn outdated`.
- `yarn npm audit --json` — read-only security audit.
- `yarn up -R` — update within current semver ranges.
- `yarn explain peer-requirements <pkg>` — diagnose peer conflicts.
- `yarn dedupe --check` — lockfile sanity.

## Pinned/blocked upgrades

- `eslint` stays `^9.39.5`: ESLint 10 breaks `eslint-plugin-react` 7.37.5.
- `eslint-config-next` must equal the `next` version (currently 16.5.3).
- `stripe` pinned exact `22.0.1`.
- `resolutions` must keep `"trim": ">=0.0.3"`.
- `@types/node` stays `25` (runtime is Node 26) until types catch up.

## Known peer warnings (accepted)

- react 19.3.0 vs `decap-cms-app` peers.
- Missing `vite` peer for `@tailwindcss/vite`.

Never "fix" these without explicit approval.

## Workflow

1. Read-only first: `yarn deps-outdated` + `yarn npm audit`.
2. In-range updates via `yarn up -R`, then `yarn check` + `yarn build`.
3. Major/range bumps are separate, approval-gated decisions — report what would break instead of doing them.
