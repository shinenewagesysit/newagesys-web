"use client";

import { useRef, useSyncExternalStore } from "react";
import { HERO, LINKS } from "@/content/site";
import SplitWords from "../SplitWords";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => prefersReducedMotion(),
    () => true
  );

  useGSAP(
    () => {
      const content = root.current!.querySelector<HTMLElement>("[data-hero-intro]")!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        content.classList.add("is-ready");
        const tl = gsap.timeline({ defaults: { ease: EASE } });
        tl.set(content, { opacity: 1 })
          .from("[data-hero-media]", { scale: 1.18, duration: 2.2, ease: "power3.out" }, 0)
          .from("[data-hero-shade]", { opacity: 0.2, duration: 1.6 }, 0)
          .from("[data-hero-kicker]", { y: 16, autoAlpha: 0, duration: 1 }, 0.35)
          .from(".split-word", { yPercent: 110, duration: 1.3, stagger: 0.07 }, 0.4)
          .from("[data-hero-sub] > *", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.9);

        // Leave the hero: media drifts down, copy lifts and dims.
        gsap.to("[data-hero-media]", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-copy]", {
          yPercent: -18,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "35% top", end: "bottom top", scrub: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        content.classList.add("is-ready");
        gsap.set(content, { opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      data-own-motion
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white"
    >
      {/* Media */}
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <video
          src={HERO.video}
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div data-hero-shade className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_21_76/0.55)_0%,rgb(4_21_76/0.1)_28%,rgb(4_21_76/0.35)_55%,rgb(2_10_42/0.92)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_21_76/0.55)_0%,transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-navy/35 lg:hidden" />

      <div data-hero-intro className="flex flex-1 flex-col">
        <div data-hero-copy className="wrap flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14">
          <p data-hero-kicker className="eyebrow mb-6 flex items-center gap-3 text-white/75">
            <span className="h-px w-8 bg-white/50" />
            {HERO.kicker}
          </p>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <SplitWords
              as="h1"
              text={"Solving tomorrow’s\nproblems, today."}
              highlight={["today."]}
              highlightClassName="text-azure"
              className="display text-[clamp(44px,7.2vw,112px)] lg:col-span-8"
            />
            <div data-hero-sub className="lg:col-span-4 lg:pb-3">
              <p className="max-w-[420px] text-[17px] leading-relaxed text-white/80">{HERO.lede}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ArrowLink href={LINKS.contact} variant="light" external={false}>
                  Start a conversation
                </ArrowLink>
                <a href="#about" className="inline-flex h-12 items-center gap-2 text-[15px] font-medium text-white/85 hover:text-white">
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/35">
                    <Icon name="play" className="size-3.5 translate-x-px" />
                  </span>
                  Our story
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
