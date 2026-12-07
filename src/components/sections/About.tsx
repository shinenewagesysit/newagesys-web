"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ABOUT, LINKS } from "@/content/site";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";
import { gsap, useGSAP } from "@/lib/gsap";

export default function About() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const words = ABOUT.statement.split(" ");

  // Statement lights up word by word as it scrolls through the viewport.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-lit]",
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="on-dark section-y relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[720px] rounded-full bg-[radial-gradient(circle,rgb(26_71_208/0.35),transparent_65%)]" />
      <div className="wrap relative">
        <p className="eyebrow text-ice" data-reveal>Who we are</p>
        <h2 id="about-title" className="sr-only">Who we are</h2>
        <p data-statement className="mt-8 max-w-[1100px] text-[clamp(28px,3.9vw,58px)] font-light leading-[1.12] tracking-[-0.03em]">
          <span className="sr-only">{ABOUT.statement}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} data-lit className={/^(three|decades,)$/.test(w) ? "text-ice" : undefined}>
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        </p>

        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-16">
          {/* Company film */}
          <div className="lg:col-span-7" data-reveal>
            <div className="relative aspect-video overflow-hidden rounded-[22px] bg-abyss">
              {playing ? (
                <iframe
                  className="absolute inset-0 size-full"
                  src={`https://www.youtube-nocookie.com/embed/${ABOUT.video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={ABOUT.video.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 size-full text-left"
                  aria-label={`Play video: ${ABOUT.video.title}`}
                >
                  <Image
                    src={ABOUT.video.poster}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 55vw, 100vw"
                    className="letterbox-fix object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.26]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_21_76/0.1),rgb(2_10_42/0.7))]" />
                  <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                    <span className="absolute size-24 animate-ping rounded-full bg-white/20 [animation-duration:2.4s] motion-reduce:hidden" />
                    <span className="relative inline-flex size-20 items-center justify-center rounded-full bg-white text-navy transition-transform duration-500 ease-out-expo group-hover:scale-110">
                      <Icon name="play" className="size-6 translate-x-0.5" />
                    </span>
                  </span>
                  <span className="absolute bottom-6 left-6 text-[15px] font-medium">
                    {ABOUT.video.title}
                    <span className="block text-[13px] font-normal text-white/65">Kochi, India</span>
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col items-start gap-9 lg:col-span-5">
            <p className="text-[18px] leading-relaxed text-white/75" data-reveal>
              {ABOUT.body}
            </p>
            <dl className="grid w-full grid-cols-2 gap-8 border-t border-white/15 pt-8">
              {ABOUT.stats.map((s) => (
                <div key={s.label} data-reveal>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[clamp(36px,3.4vw,49px)] font-light leading-[1.05] tracking-[-0.04em]">{s.value}</dd>
                  <dd className="mt-3 text-[14px] text-white/60">{s.label}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal>
              <ArrowLink href={LINKS.about} variant="ghost-dark" icon="arrowRight">
                Know more about us
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
