---
description: Full dependency review — outdated report, audit, blocked upgrades, recommended plan
---

Produce a dependency decision summary. Analysis only — no installs or file changes.

Steps:
1. Prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH.
2. Run `node scripts/deps-outdated.mjs` and `yarn npm audit --json`.
3. Cross-reference with the yarn-deps skill's pinned/blocked list:
   - eslint 10 blocked by eslint-plugin-react 7.37.5
   - eslint-config-next must match `next` (16.5.3)
   - stripe pinned exact 22.0.1
   - `trim` resolution must stay
   - @types/node stays at 25
4. Split the outdated list into:
   a. **Safe now**: fixable by `yarn up -R` within current ranges (suggest `/deps-update`).
   b. **Needs approval**: major bumps with breaking potential (typescript 7.x, stripe 23.x, etc.) — for each, state the risk in one line.
   c. **Blocked**: explicitly not to be upgraded, with the reason.
5. End with a recommended action order.

Keep the whole report under ~40 lines. Ask whether to proceed with the "Safe now" group.
