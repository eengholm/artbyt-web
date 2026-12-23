---
name: nextjs-conventions
description: Next.js 16 App Router conventions for this repo — routing, components, lint rules, verification workflow. Use when adding pages, components, or API route handlers.
---

# Next.js conventions (ArtByT)

## Routing

- App Router under `src/app/`. Public pages live in the `(site)` route group.
- Dynamic routes use `[slug]` segments; generate metadata with the helpers in `src/app/_components/seo/`.
- API route handlers live in `src/app/api/<name>/route.ts`. Server-side only — never import server secrets into client components.

## Components

- `_components/` folders are private (underscore prefix): `layout/`, `projects/`, `seo/`, `shop/`, `ui/`, `shared/`.
- Prefer server components; add `"use client"` only when interactivity is required.
- Use `next/image` for all images — the portfolio `<img>` warning is a known follow-up; don't add new `<img>` tags.

## Lint/build rules

- Flat config `eslint.config.mjs`; run `yarn lint` and `yarn typecheck` after edits, `yarn verify` before declaring done.
- Never disable lint rules wholesale; fix or document why a warning is accepted.
- `next lint` no longer exists in Next 16 — always `eslint .` via the script.

## Environment

- Before any yarn/node command, prepend `$HOME/.nvm/versions/node/v26.10.0/bin` to PATH (see AGENTS.md).
- Never read `.env.local`; use `yarn dev-doctor` for presence checks.
