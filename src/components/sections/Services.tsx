"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/content/site";
import SplitWords from "../SplitWords";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // The sticky frame follows whichever service row is crossing the middle of the screen.
  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-service]");
      const triggers = rows.map((row, i) =>
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        })
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} aria-labelledby="services-title" className="section-y bg-paper">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent" data-reveal>What we do</p>
            <SplitWords
              id="services-title"
              text={"Four specialist services,\none accountable partner."}
              className="display mt-5 text-[clamp(36px,4.4vw,64px)] text-navy"
            />
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9" data-reveal>
            Each service is run by a dedicated NewAgeSys company with its own specialists, so you get
            depth in the work and one relationship across all of it.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Sticky media frame (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-navy">
                {SERVICES.map((s, i) => (
                  <div
                    key={s.title}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out-expo ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                    }`}
                    aria-hidden={i !== active}
                  >
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 40vw, 100vw"
                      className={`object-cover ${s.office ? "letterbox-fix" : ""}`}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(2_10_42/0.75))]" />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-white">
                  <span className="text-[15px] font-medium">{SERVICES[active].title}</span>
                  <span className="text-[13px] tabular-nums text-white/70">
                    0{active + 1} / 0{SERVICES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <li
                key={s.title}
                data-service
                className={`border-t border-line py-10 transition-opacity duration-700 first:border-t-0 first:pt-0 lg:py-14 ${
                  i === active ? "lg:opacity-100" : "lg:opacity-45"
                }`}
              >
                <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden" data-clip>
                  <Image src={s.image} alt="" fill sizes="100vw" className={`object-cover ${s.office ? "letterbox-fix" : ""}`} />
                </div>
                <div className="flex items-center gap-4 text-mute">
                  <span className="text-[13px] tabular-nums">0{i + 1}</span>
                  <span className="h-px w-10 bg-line" />
                  <Icon name={s.icon} className="size-5 text-accent" />
                </div>
                <h3 className="mt-5 text-[clamp(30px,3.4vw,50px)] font-light leading-[1.05] tracking-[-0.03em] text-navy">
                  {s.title}
                </h3>
                <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-mute">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${s.title} focus areas`}>
                  {s.tags.map((t) => (
                    <li key={t} className="flex items-center gap-1 py-1.5 pr-3.5 text-[13px] leading-[1.5] text-mute">
                      <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-current" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ArrowLink href={s.href} variant={i === active ? "solid" : "ghost"}>
                    {s.cta}
                  </ArrowLink>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
