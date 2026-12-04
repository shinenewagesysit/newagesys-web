"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

let lenisRef: Lenis | null = null;
export const getLenis = () => lenisRef;

/** Height of the fixed header. Anchors land below it through `scroll-padding-top` in globals.css, which Lenis reads; keep the two in sync. */
export const NAV_HEIGHT = 76;

/** Scrolls to an in-page anchor through Lenis when it is running. */
export function scrollToHash(hash: string) {
  const el = hash === "#top" ? null : document.querySelector<HTMLElement>(hash);
  if (hash !== "#top" && !el) return;
  if (lenisRef) {
    lenisRef.scrollTo(el ?? 0, { duration: 1.4 });
  } else if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  history.replaceState(null, "", hash === "#top" ? window.location.pathname : hash);
}

/**
 * Lenis is the site's only smooth-scroll engine. It drives ScrollTrigger from
 * GSAP's ticker so scrubbed timelines and the smoothed position never drift.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, anchors: { duration: 1.4 } });
    lenisRef = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Re-measure once fonts and late images settle.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);

  return <>{children}</>;
}
