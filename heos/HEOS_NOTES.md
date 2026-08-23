# H.E.O.S — Healthcare Operating System (multi-page site)

A remake of **myheos.care** built on the **SaaS landing template**
(Next.js 16, App Router, TypeScript, Tailwind CSS v4, shadcn/ui), with the
**3D "boxes" Spline hero on every page**.

## What this is / isn't

myheos.care is a fully client-rendered SPA that also blocks AI crawlers
(`robots.txt` disallows `ClaudeBot`, `ai-train=no`). Its exact copy could not be
scraped, so this site was rebuilt from the site's public positioning:

> H.E.O.S — the Healthcare Operating System unifying clinical, financial, and
> patient experience into one intelligent, autonomous platform.

The information architecture, branding, and copy here are original, on-brand
H.E.O.S content. Send real copy or screenshots and it can be made pixel-faithful.

## Pages (each has its own 3D hero)

| Route        | Purpose                                            |
| ------------ | -------------------------------------------------- |
| `/`          | Home — pillars, trusted-by, stats, testimonials, pricing, FAQ |
| `/platform`  | Platform modules + security + stats                |
| `/solutions` | Solutions by care setting + testimonials           |
| `/pricing`   | Pricing tiers (Clinic / Health System / Enterprise) + FAQ |
| `/company`   | Mission & values + stats                           |
| `/contact`   | Demo-request form (client-side only, no backend)   |

Global `NavBar` (fixed, blur-on-scroll) and `Footer` are shared via
`app/layout.tsx` and driven by `lib/site.ts` (edit nav/footer/brand there).

## The 3D hero

`components/ui/3d-hero-section-boxes.tsx` — the component you provided, adapted:

- **Placed in `/components/ui`** per the task (the demo's
  `@/components/blocks/3d-hero-section-boxes` import is reconciled to
  `@/components/ui/...`). shadcn's `components.json` maps `ui` → `@/components/ui`,
  so every shadcn/21st component resolves its imports from that folder — keeping
  the files there is what makes the CLI and copy-paste workflow work.
- **Demo section ignored** (as requested): the `demo.tsx` / `HomePage` wrapper and
  the placeholder app-screenshot block were dropped.
- **No internal navbar**: the component's built-in `<Navbar>` was removed because
  the site has one global navbar in the layout (avoids a double navbar).
- **Parameterized**: accepts `scene`, `eyebrow`, `titleTop`, `titleBottom`,
  `description`, `primary`, `secondary` so each page passes its own headline/copy.
  All pages use the provided Spline scene (`dJqTIQ-tE3ULUPMi`).

## Dependencies added

```bash
npm install @splinetool/react-spline @splinetool/runtime
```

## Bundler note (important)

`@splinetool/runtime` statically references optional Draco/wasm files it only
fetches at runtime, which makes Next 16's default **Turbopack** build fail. The
project is pinned to **webpack** (`next dev/build --webpack` in `package.json`)
and `next.config.mjs` adds a webpack `IgnorePlugin` for those optional refs.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # verified passing — 6 static routes
npm start
```
