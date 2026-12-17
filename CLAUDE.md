# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (webpack)
npm run devp       # Start dev server on port 5555
npm run build      # Production build
npm start          # Run production server
npm run lint       # ESLint
```

No test suite is configured.

## Architecture

This is a **Next.js App Router** portfolio site for Anas Altaf (Flutter/React Native/AI developer). It is a single-page portfolio rendered at `/`, with SEO-only routes (`/sitemap.xml`, `/robots.txt`).

### Component Layers

- **`components/ui/`** — Base, reusable animated UI primitives (carousels, typewriter, sparkles, timeline, floating dock, etc.). These are mostly third-party-inspired components with Framer Motion animations.
- **`components/wrapped/`** — Section-level compositions that wire UI primitives with actual portfolio content (projects, services, testimonials, contact form).
- **`components/`** (root) — Page-level components (`heading.tsx`, `footer.tsx`, `CardDemo.tsx`) and SEO helpers (`JsonLd.tsx`, `SEOHead.tsx`, `Breadcrumbs.tsx`).

### Data & Content

- **`data/tech-stack-data.tsx`** — Single source of truth for tech categories and logo arrays used in the infinite slider.
- Portfolio content (projects list, services, testimonials) is **hardcoded inside `wrapped/` components** rather than in a separate data layer.
- The contact form (`wrapped/contact-form.tsx`) currently only logs to console — no backend/API integration.

### Styling

- **Tailwind CSS v4** with a custom `move` keyframe animation defined in `tailwind.config.ts`.
- `cn()` utility in `lib/utils.ts` combines `clsx` + `tailwind-merge` — use this for all dynamic class composition.
- Dark/light mode is supported via Tailwind's `dark:` variants.

### SEO

- All global metadata, JSON-LD schemas (Person, Organization, FAQ), and analytics are in `app/layout.tsx`.
- `app/sitemap.ts` lists `/`, `/about`, `/projects`, `/contact`, `/services` — update this if routes change.
- Structured data helpers live in `components/JsonLd.tsx`.

### Configuration

- `next.config.ts` sets `output: 'standalone'`, security headers, WebP/AVIF image optimization, and webpack code splitting for UI vendors.
- External images are loaded from `img.icons8.com` (allowed in Next.js image config).
- Path alias `@/*` maps to the repo root.
