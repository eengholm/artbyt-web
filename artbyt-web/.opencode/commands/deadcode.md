---
description: Find dead code — unused exports, files, deps (report only, propose removals)
---

Find dead code. Report only; do not delete anything without explicit approval.

Steps:
1. Scan `src/` for exports that are never imported (use grep across the repo for each export name).
2. List files under `src/` never reachable from any route or import.
3. Check `package.json` deps: report any dependency whose packages are not imported anywhere in `src/` or `scripts/` (verify by grepping the package name and its import specifiers).
4. Flag obvious leftovers: unused `_components` entries, orphaned `public/assets` images referenced nowhere.

Rules:
- Do not touch `tailwind.config.ts`, `next.config.js`, or config files in this pass — they may be load-bearing.
- Never suggest removing `resolutions` entries or pinned versions without checking the yarn-deps skill first.
- Output: a table (file, why it looks dead, confidence high/medium/low). Low-confidence items need manual confirmation before deletion.
