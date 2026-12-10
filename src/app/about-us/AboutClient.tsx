"use client";

import { useRef } from "react";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Awards from "@/components/sections/Awards";
import SocialFollow from "@/components/SocialFollow";
import ArrowLink from "@/components/ArrowLink";
import { gsap, useGSAP } from "@/lib/gsap";

/* ─── Data ───────────────────────────────────────────────────── */

const STATS = [
  { value: "30+", label: "Years in business" },
  { value: "500+", label: "International clients" },
  { value: "300+", label: "Projects delivered" },
  { value: "AI‑Powered", label: "Delivery", small: true },
];

const VALUES = [
  {
    title: "Self Motivation",
    body: "We don't wait to be told. Our people take the initiative, keep learning, and give their best — because the drive to do better comes from within. At NewAgeSys, ambition is personal and collective.",
  },
  {
    title: "Accountability and Integrity",
    body: "We do what we say and own our results, good or bad. We stay honest with clients and each other, because trust is built by keeping our word — not just when it's convenient.",
  },
  {
    title: "Open, Professional Communication",
    body: "We listen carefully, speak openly, and keep clients informed at every step, so they always know where their project stands. Clear communication is how we avoid surprises and build lasting confidence.",
  },
];

const EVENT_IMAGES = [
  { src: "/events/event01.jpg",             alt: "NewAgeSys company event",                ratio: "4/3"  },
  { src: "/events/audience-laughing.jpg",   alt: "Team members laughing at an event",      ratio: "4/3"  },
  { src: "/events/event06.jpg",             alt: "Team members clapping at an event",      ratio: "4/3"  },
  { src: "/events/event02.jpg",             alt: "NewAgeSys team gathering",               ratio: "4/3"  },
  { src: "/events/audience-cheering.jpg",   alt: "Team members cheering at an event",      ratio: "4/3"  },
  { src: "/events/event03.jpg",             alt: "NewAgeSys team activity",                ratio: "4/3"  },
];

/* ─── Component ─────────────────────────────────────────────── */

export default function AboutClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const eventsBgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ── 1. Hero parallax ──────────────────────────────── */
        gsap.to(heroImgRef.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-about-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        /* ── 2. Hero copy lifts out on scroll ─────────────── */
        gsap.to("[data-hero-copy]", {
          yPercent: -12,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-about-hero]",
            start: "50% top",
            end: "bottom top",
            scrub: true,
          },
        });

        /* ── 3. Events section background parallax ────────── */
        gsap.to(eventsBgRef.current, {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: "#events",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        /* ── 4. Story section slides up from hero ─────────── */
        gsap.fromTo(
          "[data-story-section]",
          { y: 60, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "expo.out",
            duration: 1.4,
            scrollTrigger: {
              trigger: "[data-story-section]",
              start: "top 85%",
              once: true,
            },
          }
        );

        /* ── 4. Events images staggered parallax ──────────── */
        gsap.utils.toArray<HTMLElement>("[data-event-img]").forEach((el, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            el,
            { y: dir * 50, autoAlpha: 0, scale: 0.95 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              ease: "expo.out",
              duration: 1.2,
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        /* ── 6. Events slow parallax drift ───────────────── */
        gsap.utils.toArray<HTMLElement>("[data-event-img]").forEach((el, i) => {
          const speed = [0.06, -0.08, 0.05, -0.06, 0.07, -0.05][i] ?? 0.05;
          gsap.to(el.querySelector("img"), {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <PageShell>

        {/* ── Hero ──────────────────────────────────────────── */}
        <section
          id="top"
          data-about-hero
          className="on-dark relative h-[90svh] min-h-[560px] overflow-hidden text-white"
          aria-label="About NewAgeSys"
        >
          {/* Background image with parallax */}
          <div
            ref={heroImgRef}
            className="absolute inset-0 will-change-transform"
            style={{ top: "-15%", bottom: "-15%" }}
          >
            <Image
              src="/about-us-banner.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Overlay — gradient from bottom for text legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/40 to-navy/10" aria-hidden="true" />

          {/* Copy */}
          <div
            data-hero-copy
            className="relative flex h-full flex-col items-start justify-end wrap pb-[clamp(60px,10svh,120px)]"
          >
            <p className="eyebrow mb-6 text-ice/80">About NewAgeSys · Since 1994</p>
            <h1 className="display text-[clamp(42px,6.5vw,96px)] max-w-4xl leading-[1.0]">
              Where Experience Meets{" "}
              <span className="text-ice">What's Next.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[clamp(16px,1.6vw,20px)] leading-relaxed text-white/70">
              For over 30 years, NewAgeSys has empowered Fortune 1000 companies with the right people, technology, and business solutions — from Princeton, NJ and Kochi, India.
            </p>
          </div>

        </section>

        {/* ── Story + Stats ─────────────────────────────────── */}
        <section
          data-story-section
          aria-labelledby="story-title"
          className="bg-white"
        >
          <div className="wrap section-y">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5" data-reveal>
                <p className="eyebrow text-accent">Our Story</p>
                <h2 id="story-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                  The NewAgeSys Story
                </h2>
                <p className="mt-6 text-[16px] leading-relaxed text-mute">
                  Founded in 1994, NewAgeSys began with a vision to deliver quality technology and business solutions. Over the years, we have grown our expertise across software development, recruitment, clinical data services, and specialised business solutions.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-mute">
                  With a presence in the USA and India, we continue to evolve, embrace new opportunities, and help businesses move forward through innovation, expertise, and lasting partnerships.
                </p>
                <div className="mt-10">
                  <ArrowLink href="/contact" variant="solid">Start a conversation</ArrowLink>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line lg:col-span-7" data-reveal>
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col justify-between gap-6 bg-paper p-8 md:p-10">
                    <span
                      className={`font-extralight leading-none tracking-[-0.04em] text-navy ${
                        s.small
                          ? "text-[clamp(24px,2.8vw,38px)]"
                          : "text-[clamp(42px,5vw,72px)]"
                      }`}
                    >
                      {s.value}
                    </span>
                    <span className="text-[14px] uppercase tracking-widest text-mute">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Vision & Mission ──────────────────────────────── */}
        <section aria-labelledby="vision-title" className="bg-abyss relative overflow-hidden">
          <Image
            src="/vision-mission-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-90 pointer-events-none"
          />
          <div className="relative wrap section-y">
            <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
              <div className="bg-white p-8 md:p-12" data-reveal>
                <p className="eyebrow text-accent">Our Vision</p>
                <h2 id="vision-title" className="mt-4 text-[clamp(22px,2.4vw,32px)] font-light leading-[1.25] tracking-[-0.025em] text-navy">
                  Build relationships. Deliver trust.
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-mute">
                  Our vision is to build lasting relationships with our clients by consistently delivering high-quality, reliable, and value-driven services they can trust.
                </p>
              </div>
              <div className="on-dark bg-brand p-8 text-white md:p-12" data-reveal>
                <p className="eyebrow text-ice/80">Our Mission</p>
                <h2 className="mt-4 text-[clamp(22px,2.4vw,32px)] font-light leading-[1.25] tracking-[-0.025em]">
                  Quality solutions. Best value. On time.
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-white/75">
                  Our mission is to provide quality business solutions at the best value. We focus on working efficiently and delivering every project on time — often ahead of schedule.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Our Team ──────────────────────────────────────── */}
        <section aria-labelledby="team-title" className="bg-white">
          <div className="wrap section-y">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24 lg:items-center">
              <div className="lg:col-span-5" data-reveal>
                <p className="eyebrow text-accent">NewAgeSys IT — Our Team</p>
                <h2 id="team-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                  Tomorrow's biggest problems need the right people.
                </h2>
                <p className="mt-6 text-[16px] leading-relaxed text-mute">
                  At NewAgeSys, we believe investing in people is investing in the future. We focus on skill development, knowledge sharing, and teamwork to help our employees stay updated, confident, and ready to take on new challenges.
                </p>
                <div className="mt-10">
                  <ArrowLink href="/career" variant="solid">Join our team</ArrowLink>
                </div>
              </div>
              <div className="relative lg:col-span-7" data-reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper" data-clip>
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
                    alt="NewAgeSys team collaborating"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Events & Culture ──────────────────────────────── */}
        <section
          id="events"
          aria-labelledby="events-title"
          className="relative z-20 overflow-hidden bg-black text-white"
        >
          {/* Parallax background image */}
          <div
            ref={eventsBgRef}
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{ top: "-20%", bottom: "-20%" }}
          >
            <Image
              src="/gradient_bg.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-90"
            />
          </div>

          {/* Top reveal: fade-in gradient from black */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent z-10" />

          <div className="relative wrap section-y">
            {/* Header */}
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
              <div className="lg:col-span-6">
                <p className="eyebrow text-white/50">Events & Culture</p>
                <h2
                  id="events-title"
                  className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-white"
                >
                  Where great work meets great people.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[16px] leading-relaxed text-white/55">
                  At NewAgeSys, culture is built in the moments we share — celebrations, learning sessions, and team milestones that remind us why we do what we do.
                </p>
              </div>
            </div>

            {/* Gallery: uniform 3-column grid, 2 rows */}
            <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EVENT_IMAGES.map((img) => (
                <div
                  key={img.src}
                  data-event-img
                  className="relative overflow-hidden rounded-xl bg-white/5"
                  style={{ aspectRatio: "4/3" }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 hover:bg-black/0" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom transition back to white */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/5 to-transparent" />
        </section>

        {/* ── Core Values ───────────────────────────────────── */}
        <section aria-labelledby="values-title" className="bg-white">
          <div className="wrap section-y">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
              <div className="lg:col-span-5">
                <p className="eyebrow text-accent">Our Core Values</p>
                <h2 id="values-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                  The principles that guide every decision.
                </h2>
              </div>
            </div>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
              {VALUES.map((v, i) => (
                <li
                  key={v.title}
                  data-reveal
                  className="group flex flex-col gap-10 bg-paper p-7 transition-colors duration-500 hover:bg-navy hover:text-white md:p-10"
                >
                  <span className="text-[clamp(56px,6vw,88px)] font-extralight leading-none tracking-[-0.05em] text-accent transition-colors group-hover:text-ice">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-navy transition-colors group-hover:text-white">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mute transition-colors group-hover:text-white/70">
                      {v.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Awards ────────────────────────────────────────── */}
        <Awards />

        {/* ── Social Follow ─────────────────────────────────── */}
        <SocialFollow />

      </PageShell>
    </div>
  );
}
