---
description: Run a yarn security audit and summarize vulnerabilities
---

Run `yarn npm audit --json` (read-only) and summarize the findings.

Steps:
1. Run `yarn npm audit --json` via the shell.
2. Parse the JSON; list every advisory: severity, package, vulnerable range, patched range.
3. For each vulnerable package, check what range `package.json` currently requests and whether a simple in-range fix exists.
4. State clearly which issues are fixed by `yarn up` within current ranges vs which need a range bump (breaking → needs approval, suggest `/deps-major`).

Rules:
- Do not modify `package.json` or the lockfile from this command.
- Never print secrets; the audit output contains no secrets, but do not read `.env.local` while doing this.
- Keep the summary compact: one line per advisory.
