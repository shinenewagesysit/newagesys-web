"use client";

import { FOOTER_COLUMNS, OFFICES, SOCIALS, LINKS } from "@/content/site";
import DotWordmark from "../DotWordmark";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";
import { scrollToHash } from "../SmoothScroll";

// Update yearly (kept static so the page can be fully prerendered).
const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="bg-paper" aria-labelledby="footer-title">
      <div className="on-dark relative overflow-hidden rounded-t-[32px] bg-navy text-white md:rounded-t-[48px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(26_71_208/0.45),transparent_55%)]" />
        <div className="wrap relative pt-20 md:pt-28">
          {/* CTA */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 id="footer-title" className="display text-[clamp(40px,5.6vw,84px)] lg:col-span-8" data-reveal>
              Let’s solve tomorrow’s
              <br />
              problems, <span className="text-ice">together.</span>
            </h2>
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end" data-reveal>
              <p className="max-w-xs text-[16px] leading-relaxed text-white/70 lg:text-right">
                Talent, software, clinical data or facility support: tell us what you need and we’ll route you to the right team.
              </p>
              <ArrowLink href={LINKS.contact} variant="light" external={false}>
                Start a conversation
              </ArrowLink>
            </div>
          </div>

          {/* Links + offices */}
          <div className="mt-20 grid gap-12 border-t border-white/15 pt-14 sm:grid-cols-2 lg:grid-cols-12">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title} className="lg:col-span-2 lg:py-8">
                <p className="eyebrow text-ice/80">{col.title}</p>
                <ul className="mt-6 space-y-3 text-[15px]">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-white/75 transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="grid items-start gap-5 sm:col-span-2 sm:grid-cols-2 lg:col-span-6">
              {OFFICES.map((o) => (
                <address key={o.label} className="rounded-2xl bg-abyss/35 p-8 not-italic">
                  <p className="eyebrow text-ice/80">{o.label}</p>
                  <p className="mt-6 text-[15px] leading-relaxed text-white/75">
                    {o.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </p>
                  <a href={o.phone.href} className="mt-4 flex items-center gap-3 text-[15px] text-white/75 hover:text-white">
                    <Icon name="phone" className="size-4 text-white/45" />
                    {o.phone.label}
                  </a>
                  <a href={o.email.href} className="mt-2 flex items-center gap-3 text-[15px] text-white/75 hover:text-white">
                    <Icon name="letter" className="size-4 text-white/45" />
                    {o.email.label}
                  </a>
                </address>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] text-white/55">Follow NewAgeSys</p>
            <ul className="flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`NewAgeSys on ${s.name} (opens in a new tab)`}
                    className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-navy"
                  >
                    <Icon name={s.icon} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dot-matrix wordmark */}
        <div className="wrap relative mt-16 md:mt-20">
          <DotWordmark className="aspect-[1452/240]" />
        </div>

        <div data-footer-bar className="wrap relative flex flex-col gap-4 border-t border-white/10 py-7 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} NewAgeSys Solutions (P) Ltd. All rights reserved.</p>
          <button
            type="button"
            onClick={() => scrollToHash("#top")}
            className="inline-flex items-center gap-2 self-start text-white/70 hover:text-white sm:self-auto"
          >
            Back to top <Icon name="arrowUp" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
