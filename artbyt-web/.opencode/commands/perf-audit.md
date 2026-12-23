---
description: Performance review — bundle, images, rendering, data fetching (read-only analysis)
---

Perform a performance review. Report findings only; do not change code without approval.

Checklist:
1. **Images**: find any `<img>` tags or unoptimized `next/image` usage; photography site — check `next.config.js` image config and file sizes in `public/assets/`.
2. **Rendering**: identify client components ("use client") that could be server components; check the homepage slideshow and portfolio gallery for unnecessary client JS.
3. **Data fetching**: content loading via `src/lib/` — check for repeated reads, missing caching, unbounded Markdown parsing.
4. **Bundle**: run `yarn build` and read the route table output; flag routes with unusually large First Load JS. Note the `modularizeImports` config in `next.config.js`.
5. **Cart store**: confirm `useSyncExternalStore` usage doesn't re-render the whole tree on every change.

Output: findings ordered by user impact, each with file path, expected gain, and suggested fix. Ask before applying fixes.
