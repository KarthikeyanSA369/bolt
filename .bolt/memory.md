# Project memory

## Product intent & audience

- Premium software studio showcase / product discovery site for five demo products: BatchWave, Cleanify, QuickBrowse, QuickLaunch, Terminal Board.
- Goals: product discovery (search, filters, sorting, statuses), product detail pages, and real binary downloads served via Cloudflare R2 + Workers (signed/controlled URLs).
- Audience: general users browsing/downloading desktop & mobile apps; future admin dashboard planned (must be auth-gated, never public).

## Brand personality & voice

- Sophisticated, fluid, professionally crafted; premium studio feel, not cookie-cutter.
- Motion-first identity: animations are a stated major priority, but never at the cost of performance.

## Visual design & UX direction

- "Pure Minimal" light theme: white base + cobalt blue accent; success and warning colors defined; soft shadows; ~8px spacing rhythm; Inter typography.
- Components: floating glass sticky navbar with sliding active indicator, animated logo, magnetic CTA buttons, animated mobile menu, premium product cards (3D tilt, cursor spotlight, staggered entrance, status badges, tech badge transitions).
- Hero: character-by-character heading reveal with 3D flip-in, cobalt gradient on last word, mouse-following spotlight, floating product preview cards (clickable), floating badges, grid backdrop, scroll parallax + scroll indicator.
- Motion tokens: button hover 150ms, card hover 300ms, page transition 400ms, hero text 600ms, section reveal 700ms; natural easing, spring where apt, GPU-friendly transforms; avoid continuous animation.
- Accessibility/perf: respect `prefers-reduced-motion` (static hero fallback), reduced animation intensity on mobile/low-power devices, no horizontal overflow, touch-friendly, lazy images, keyboard support, semantic HTML, code splitting, SEO metadata + sitemap/robots.
- Future phases: catalogue with filters/sorting/empty states, detail pages (gallery, changelog, install info), horizontal carousel, marquee, animated counters, loading screen.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind, shadcn/ui, lucide-react icons; no extra UI/icon packages unless necessary.
- Product data separated from UI in `src/data/products.ts` with TypeScript interfaces; five products exist only as clearly-labelled demonstration data.
- Downloads: no fake links — unavailable builds show "Coming Soon"; demo entries marked as such; R2 secrets never in frontend.
- Recommended structure in use: `src/{components/{common,layout,products,animations},pages,data,hooks,lib,types,styles}` plus separate `workers/` for backend APIs.
- Development is phased (6 phases) with a mandatory pause for user approval between phases.
- Phase 1 complete (builds successfully): design tokens, global styles + reduced-motion rule, navbar (glass sticky, sliding indicator, search with Esc close, magnetic CTA, animated mobile menu), animated hero, typed data model, product card system, footer. Bonus `/products` preview page proves card motion. Catalogue, detail pages, gallery, downloads are "coming in next phase" placeholders.
- Next: Phase 2 — featured products section, categories, tech marquee, rest of home page.

## Open questions & assumptions

- Hero tuning (headline pacing, card positions, spotlight intensity) awaits user feedback; Phase 2 start awaits approval.
- Actual download binaries, deployment URLs, and download statistics do not exist yet; R2/Workers not yet configured (Phase 5).
- Admin dashboard functionality deferred until authentication/authorization is implemented.