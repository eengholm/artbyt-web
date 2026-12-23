---
description: Check the dev environment and env-var presence (read-only)
---

Run the dev-doctor script and summarize the result.

!`node scripts/dev-doctor.mjs`

Report:
1. Whether Node/Yarn versions are correct (Node v26.10.0 via the ARM nvm install; if the script failed because of "bad CPU type", remind to prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH).
2. Which required env keys are present/missing (key names only — never values).
3. Any other warnings the script printed.

If something is broken, suggest the minimal fix. Do not read `.env.local` directly.
