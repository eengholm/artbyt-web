---
description: Diagnose and fix a failing build/typecheck/lint
---

Reproduce a failing verification, diagnose, and fix minimally.

Steps:
1. Prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH.
2. Run `yarn check` first (fast). If it passes, run `yarn build` to catch build-only failures.
3. Read the error output carefully; identify the root cause (don't patch symptoms).
4. Apply the smallest fix that resolves the error. Prefer fixing the code over disabling rules or loosening types.
5. Re-run `yarn verify` to confirm all green.
6. Summarize: root cause, the fix, and anything that was worked around.

Constraints:
- Never read `.env.local`; if the failure looks env-related, use `yarn dev-doctor` (key names only).
- If the fix requires a dependency change, stop and report instead — dependency changes are approval-gated.
