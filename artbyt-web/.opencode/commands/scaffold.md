---
description: Scaffold a new page, component, API route or content type following repo conventions
argument hint: <type> <name> e.g. "page about-new" or "api webhooks/gelato"
---

Scaffold new code following the repo's conventions. Arguments: $ARGUMENTS

Rules:
1. Determine the type from the arguments: `page`, `component`, `api`, or `content`.
2. Place it in the right location (see AGENTS.md layout): pages under `src/app/(site)/`, components under `src/app/_components/<group>/`, API routes in `src/app/api/<name>/route.ts`, content Markdown in `content/`.
3. Copy the structure of the closest existing sibling (read one first, mirror its style: exports, metadata, imports).
4. Apply the nextjs-conventions skill: server components by default, `next/image` for images, SEO helpers for pages.
5. Finish with `yarn check` and report what was created.

If the type is ambiguous, ask before creating anything.
