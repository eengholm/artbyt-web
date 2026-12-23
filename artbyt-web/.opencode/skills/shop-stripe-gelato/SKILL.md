---
name: shop-stripe-gelato
description: Shop, cart, Stripe checkout and Gelato fulfillment conventions. Use when touching cart state, checkout, webhooks, withdrawals, or product/fulfillment code.
---

# Shop / Stripe / Gelato conventions

## Cart state

- `src/app/_components/shop/cart-context.tsx` uses `useSyncExternalStore` with a module-level store and a stable `EMPTY_CART` snapshot for SSR. Do not reintroduce `useState`-based global state; keep the public API (hooks/context shape) unchanged.
- Cart pages: `/shop`, `/shop/[slug]`, `/shop/cart`, `/success`.

## Stripe

- Server-only code: `src/lib/` helpers and `src/app/api/checkout/route.ts`, `src/app/api/webhooks/stripe/route.ts`.
- Webhook signature verification must never be loosened; `STRIPE_WEBHOOK_SECRET` is verified against the raw request body.
- `stripe` is pinned to an exact version (`22.0.1`) — changing it is a breaking-change decision, route through `/deps-major`.
- Never expose `STRIPE_SECRET_KEY` client-side or in logs.

## Gelato

- Fulfillment via `src/lib/` Gelato helpers; `GELATO_API_KEY` is server-side only.
- Withdrawal flows live in `src/app/api/withdrawals/` — treat as security-sensitive.

## Content

- Product/project Markdown in `content/` (gray-matter + remark). CMS is Decap at `/admin`; don't hand-edit YAML structure without checking `content/settings` and the CMS config.

## Verification

After any shop-related change: `yarn verify`. Manual-check the checkout path against test mode if Stripe behavior changed.
