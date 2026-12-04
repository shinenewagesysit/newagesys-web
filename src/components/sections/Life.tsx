"use client";

import { useRef } from "react";
import Image from "next/image";
import { LIFE } from "@/content/site";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";
import Logo from "../Logo";
import { gsap, useGSAP } from "@/lib/gsap";

function JoinBadge() {
  const text = "Join our team · Join our team · ";
  return (
    <a
      href={LIFE.href}
      className="group absolute -bottom-12 right-6 inline-flex size-28 items-center justify-center rounded-full bg-white text-navy shadow-[0_20px_50px_-20px_rgb(4_21_76/0.45)] md:right-10 md:size-32"
      aria-label="Join our team: view careers"
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-2 size-[calc(100%-16px)]" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current text-[10.5px] font-medium uppercase tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-navy text-white transition-transform duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-accent">
        <Icon name="arrowUpRight" className="size-5" />
      </span>
    </a>
  );
}

export default function Life() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-life-bg]", { scale: 1.15 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
        });
        // Title recedes as the card slides over it.
        gsap.to("[data-life-title]", {
          scale: 0.9,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: "[data-life-card]", start: "top 55%", end: "top 12%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="life" ref={root} aria-labelledby="life-title" className="relative bg-navy">
      {/* Sticky backdrop */}
      <div className="on-dark sticky top-0 h-[100svh] overflow-hidden text-white">
        <div data-life-bg className="absolute inset-0 will-change-transform">
          <Image src={LIFE.backdrop} alt="" fill sizes="100vw" className="letterbox-fix object-cover" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_21_76/0.6),rgb(4_21_76/0.35)_45%,rgb(4_21_76/0.75))]" />
        <div data-life-title className="wrap relative flex h-full flex-col items-center justify-start pt-[18svh] text-center">
          <p className="eyebrow text-white/75">Careers · Culture</p>
          <h2 id="life-title" className="display mt-6 text-[clamp(48px,9vw,148px)]">
            Life at{" "}
            {/* Wordmark: 0.77em tall, its baseline (77.7% down the artwork) sits on the text baseline. */}
            <Logo className="ml-[0.06em] inline-block h-[0.77em] w-auto align-[-0.172em]" />
          </h2>
        </div>
      </div>

      {/* Card that slides over the backdrop */}
      <div className="relative z-10 -mt-[40svh] pb-24 md:pb-32">
        <div className="wrap">
          <div data-life-card className="rounded-[28px] bg-white p-5 shadow-[0_-30px_80px_-30px_rgb(2_10_42/0.5)] sm:p-8 md:rounded-[36px] md:p-12 lg:p-16">
            <div className="relative">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]" data-clip>
                <Image src={LIFE.image} alt="NewAgeSys colleagues at work in the open-plan Kochi office" fill sizes="(min-width:1360px) 1200px, 90vw" className="letterbox-fix object-cover" />
              </div>
              <JoinBadge />
            </div>

            <div className="mt-20 grid gap-8 lg:grid-cols-12">
              <p className="eyebrow text-accent lg:col-span-3" data-reveal>Our core values</p>
              <p className="text-[clamp(22px,2.4vw,32px)] font-light leading-[1.3] tracking-[-0.02em] text-navy lg:col-span-9" data-reveal>
                {LIFE.intro}
              </p>
            </div>

            <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
              {LIFE.values.map((v, i) => (
                <li key={v.title} data-reveal className="group flex flex-col gap-10 bg-paper p-7 transition-colors duration-500 hover:bg-navy hover:text-white md:p-9">
                  <span className="text-[clamp(56px,6vw,88px)] font-extralight leading-none tracking-[-0.05em] text-accent transition-colors group-hover:text-ice">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em] text-navy transition-colors group-hover:text-white">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mute transition-colors group-hover:text-white/70">{v.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="on-dark mt-6 flex flex-col items-start justify-between gap-8 rounded-2xl bg-navy p-8 text-white md:flex-row md:items-center md:p-10" data-reveal>
              <p className="max-w-xl text-[clamp(24px,2.6vw,36px)] font-light leading-[1.15] tracking-[-0.025em]">
                Build a career with people who own their work.
              </p>
              <ArrowLink href={LIFE.href} variant="light">
                {LIFE.cta}
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
