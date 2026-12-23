---
description: Update dependencies within current semver ranges and verify
---

Update dependencies within existing semver ranges, then verify.

Workflow:
1. Prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH.
2. Run `yarn up -R` (interactive: accept latest within range). This is gated by permissions — wait for approval.
3. Confirm `resolutions` still contains `"trim": ">=0.0.3"` and that `eslint` is still `^9.39.5` and `eslint-config-next` still matches the `next` version (both should be 16.5.3). Restore `package.json` if a tool rewrote these.
4. Run `yarn check` and then `yarn build`.
5. Summarize: what changed (package: old → new), peer warnings (ignore the known react/decap-cms and vite/@tailwindcss/vite ones), and verification results.

Do not bump major versions here — anything requiring a range change belongs to `/deps-major`.
