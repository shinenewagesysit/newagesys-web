# NewAgeSys Solutions — homepage

Next.js 16 (App Router) · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis (sole smooth-scroll engine) · Three.js (AI section only).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (page is fully static)
```

## Where things live

| What | File |
| --- | --- |
| All copy, links, images | `src/content/site.ts` |
| Brand tokens (colors, type, spacing) | `src/app/globals.css` (`@theme`) |
| Sections, in page order | `src/components/sections/*` and `src/app/page.tsx` |
| Shared scroll reveals | `src/components/RevealManager.tsx` |
| Smooth scroll (Lenis ↔ ScrollTrigger) | `src/components/SmoothScroll.tsx` |
| AI particle orb (Three.js shader) | `src/components/AIOrb.tsx` |
| Footer dot-matrix wordmark | `src/components/DotWordmark.tsx` |
| Icons | `scripts/build-icons.mjs` → `src/components/icon-data.ts` |

## Before launch

- **Case studies** in `site.ts` are sample entries. Replace them with real, client-approved work.
- **Award marks**: add `logo: "/awards/<file>.svg"` to each `AWARDS` item to swap the typographic plates for official logos.
- **Media** is hotlinked from the current NewAgeSys sites and Unsplash. Copy the files into `/public`, update paths in `site.ts`, and trim `images.remotePatterns` in `next.config.ts`.
- **Hero**: cycles real office stills. These have letterbox bars baked in, which `.letterbox-fix` hides. A dedicated hero video can replace them later.
- Update the footer year in `src/components/sections/Footer.tsx`.

## Motion and accessibility

- Every animation lives inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Under reduced motion, Lenis, the slideshow, the marquee, the orb and the dot hover all stand down, and content renders in its final state.
- Split headings keep one unsplit, screen-reader string; the per-word spans are `aria-hidden`.
- The orb and the wordmark canvases pause off screen and in hidden tabs, cap device pixel ratio, and clean up on unmount. A CSS glow stands in for the orb if WebGL is unavailable.
