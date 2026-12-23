---
description: Security review of the codebase — secrets handling, API routes, webhooks, deps (read-only analysis)
---

Perform a security review. Do not change code; report findings only.

Checklist:
1. **Secrets**: confirm no secret values are committed or printed anywhere. Check `.env.local` is gitignored; grep tracked files for hardcoded `sk_`, `pk_` (live/test keys), API tokens, or `process.env.STRIPE_SECRET_KEY` usage outside `src/lib/` + API routes. Key names only, never values.
2. **Stripe**: inspect `src/app/api/checkout/route.ts` and `src/app/api/webhooks/stripe/route.ts` — verify webhook signature verification is intact, amounts are computed server-side (never from the client), and no secret is sent to the browser.
3. **API routes**: check `src/app/api/auth/callback`, `src/app/api/withdrawals/` — auth checks present, inputs validated, no server-only data leaked.
4. **Dependencies**: run `yarn npm audit --json` and summarize advisories (severity, package, fix).
5. **Headers/config**: review `next.config.js` and any security headers setup.

Output: a findings list ordered by severity, each with file path and a concrete fix suggestion. Ask before applying any fix.
