---
description: List dependencies that are outdated vs current semver ranges
---

Run the outdated-deps report and summarize it.

!`node scripts/deps-outdated.mjs`

Notes:
- Yarn 4 has no `yarn outdated`; this script compares installed versions against the latest published versions.
- Group results into: safe in-range updates, out-of-range updates, and known-blocked upgrades (eslint 10 is blocked by eslint-plugin-react 7.37.5 — do not propose it).
- Keep the output short: a table of package, installed, latest, and a one-line verdict.
- Do NOT run any install/update command from this command; use `/deps-update` for that.
