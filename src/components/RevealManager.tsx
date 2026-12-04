"use client";

import { gsap, ScrollTrigger, useGSAP, EASE } from "@/lib/gsap";

/**
 * One place for the site's shared scroll reveals:
 *  [data-split]  headings  → words rise out of their masks
 *  [data-reveal] blocks    → fade up, batched
 *  [data-clip]   media     → clip-path opens while the image settles
 * Sections with bespoke choreography opt out with data-own-motion.
 * Under reduced motion nothing is hidden, so final states render immediately.
 */
export default function RevealManager() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-split]:not([data-own-motion] [data-split])").forEach((el) => {
        gsap.from(el.querySelectorAll(".split-word"), {
          yPercent: 110,
          duration: 1.15,
          ease: EASE,
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.set("[data-reveal]", { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, ease: EASE, stagger: 0.08, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const media = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        tl.from(el, { clipPath: "inset(14% 8% 14% 8% round 16px)", duration: 1.4, ease: EASE });
        if (media) tl.from(media, { scale: 1.25, duration: 1.6, ease: EASE }, 0);
      });
    });
    return () => mm.revert();
  });

  return null;
}
