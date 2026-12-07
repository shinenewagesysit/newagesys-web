"use client";

import { useRef } from "react";
import { AI } from "@/content/site";
import AIOrb from "../AIOrb";
import ArrowLink from "../ArrowLink";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

export default function AISection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The orb rises and swells as the section arrives, then eases off as it leaves.
        gsap.fromTo(
          "[data-orb]",
          { scale: 0.62, yPercent: 18, opacity: 0.2 },
          {
            scale: 1,
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: 0.8 },
          }
        );
        gsap.to("[data-orb]", {
          scale: 1.15,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "60% top", end: "bottom top", scrub: 0.8 },
        });
        gsap.from("[data-ai-line]", {
          yPercent: 100,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-ai-title]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="ai"
      ref={root}
      data-own-motion
      aria-labelledby="ai-title"
      className="on-dark relative isolate overflow-hidden bg-abyss text-white"
    >
      {/* faint grid for a technical floor */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />

      <div className="wrap section-y relative flex flex-col items-center text-center">
        <div data-orb className="pointer-events-none absolute left-1/2 top-[3%] -z-10 aspect-square w-[min(980px,135vw)] -translate-x-1/2 will-change-transform">
          <AIOrb className="size-full" />
        </div>

        <p className="mt-[clamp(120px,20vw,300px)] inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[13px] font-medium text-white/85 backdrop-blur" data-reveal>
          <span className="size-1.5 rounded-full bg-ice shadow-[0_0_12px_2px_rgb(157_182_255/0.8)]" />
          {AI.eyebrow}
        </p>

        <h2 id="ai-title" data-ai-title className="display mt-8 max-w-[1200px] text-[clamp(36px,5vw,80px)]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-ai-line className="block text-white/55">{AI.titleA}</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-ai-line className="block bg-[linear-gradient(100deg,#ffffff_20%,#9db6ff_60%,#5b7cff)] bg-clip-text text-transparent">
              {AI.titleB}
            </span>
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-white/70" data-reveal>
          {AI.body}
        </p>
        <div className="mt-10" data-reveal>
          <ArrowLink href={AI.href} variant="light">
            {AI.cta}
          </ArrowLink>
        </div>

        <ul className="mt-24 grid w-full gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-left sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
          {AI.capabilities.map((c) => (
            <li key={c.title} data-reveal className="bg-abyss/90 p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-navy/80">
              <Image src={c.icon.src} alt="" width={c.icon.w} height={50} unoptimized className="h-[50px] w-auto" />
              <h3 className="mt-10 text-[19px] font-medium tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
