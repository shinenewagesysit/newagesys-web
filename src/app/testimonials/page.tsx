import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import ArrowLink from "@/components/ArrowLink";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Client Stories — NewAgeSys Solutions",
  description:
    "Explore how NewAgeSys partners with businesses to solve complex challenges, accelerate innovation, and deliver measurable results.",
};

/* ─── Data ───────────────────────────────────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      "NewAgeSys delivered our mobile platform on time and within budget. Their team was professional, communicative, and genuinely invested in our product's success from day one.",
    name: "Sarah Mitchell",
    title: "CEO",
    company: "HealthTrack Platform",
    industry: "Healthcare",
    avatar: null,
  },
  {
    quote:
      "The offshore development team integrated seamlessly with our in-house staff. Code quality was excellent and the agile delivery model meant we always knew the project status.",
    name: "James R. Chen",
    title: "CTO",
    company: "CloudScale SaaS",
    industry: "Technology",
    avatar: null,
  },
  {
    quote:
      "They rebuilt our legacy recruitment platform from scratch. What impressed us most was their understanding of our domain — they asked the right questions before writing a single line of code.",
    name: "Amanda Torres",
    title: "VP of Technology",
    company: "TalentBridge Group",
    industry: "Staffing",
    avatar: null,
  },
  {
    quote:
      "Excellent project management and clear milestones throughout. NewAgeSys took full ownership of delivery and the final product exceeded every expectation we had set.",
    name: "Kevin Patel",
    title: "Product Manager",
    company: "InsurTech Solutions",
    industry: "Insurance",
    avatar: null,
  },
  {
    quote:
      "We engaged NewAgeSys for a complex ERP integration. Their team navigated the technical challenges confidently and kept us informed at every stage. Highly recommend.",
    name: "Laura Hoffman",
    title: "Director of Operations",
    company: "FreightLink Logistics",
    industry: "Logistics",
    avatar: null,
  },
  {
    quote:
      "Quality of work is consistently high. We have worked with NewAgeSys on three separate projects and each one has been delivered to the same professional standard.",
    name: "David Park",
    title: "Co-founder",
    company: "PropTech Ventures",
    industry: "Real Estate",
    avatar: null,
  },
];

const CASE_STUDIES = [
  {
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    industry: "Healthcare",
    title: "AI-Assisted Clinical Trial Platform",
    description:
      "Built a full-stack clinical data management system that reduced trial processing time by 40% for a leading biotech sponsor.",
    href: "/case-study",
  },
  {
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    industry: "Logistics",
    title: "Real-Time Fleet Tracking ERP",
    description:
      "Designed and delivered a scalable logistics ERP integrated with live GPS data, cutting dispatch errors by 60% across 12 depots.",
    href: "/case-study",
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    industry: "Recruitment",
    title: "Enterprise Talent Acquisition Portal",
    description:
      "Rebuilt a Fortune 500 company's recruitment portal, reducing time-to-hire by 35% and improving candidate experience scores.",
    href: "/case-study",
  },
];

/* ─── Sub-components ─────────────────────────────────────────── */

function Monogram({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  return (
    <div className="flex size-14 items-center justify-center rounded-full bg-navy text-white text-[16px] font-medium tracking-wide select-none">
      {initials}
    </div>
  );
}

function QuoteIcon() {
  return (
    <svg width="32" height="24" viewBox="0 0 32 24" fill="none" aria-hidden="true">
      <path
        d="M0 24V14.4C0 10.56 0.853333 7.25333 2.56 4.48C4.26667 1.70667 6.82667 0 10.24 0L11.52 2.56C9.38667 3.2 7.73333 4.42667 6.56 6.24C5.38667 8.05333 4.8 10.0267 4.8 12.16H9.6V24H0ZM20.48 24V14.4C20.48 10.56 21.3333 7.25333 23.04 4.48C24.7467 1.70667 27.3067 0 30.72 0L32 2.56C29.8667 3.2 28.2133 4.42667 27.04 6.24C25.8667 8.05333 25.28 10.0267 25.28 12.16H30.08V24H20.48Z"
        fill="currentColor"
        className="text-accent/20"
      />
    </svg>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */

export default function TestimonialsPage() {
  return (
    <PageShell>

      {/* ── Intro ─────────────────────────────────────────── */}
      <section className="bg-white pt-[76px]">
        <div className="wrap text-center py-[clamp(66px,8.25vw,120px)]">
          <p className="eyebrow text-accent" data-reveal>Client Stories</p>
          <h1
            className="mt-5 text-[clamp(36px,5vw,72px)] font-light leading-[1.1] tracking-[-0.04em] text-navy max-w-4xl mx-auto"
            data-reveal
          >
            Trusted by{" "}
            <span className="text-accent">Industry Leaders.</span>
          </h1>
          <p
            className="mt-6 max-w-2xl mx-auto text-[clamp(16px,1.5vw,19px)] leading-relaxed text-mute"
            data-reveal
          >
            Explore how NewAgeSys partners with businesses to solve complex challenges, accelerate innovation, and deliver meaningful results through technology and specialized expertise.
          </p>
        </div>
      </section>

      {/* ── Testimonials Grid ─────────────────────────────── */}
      <section aria-label="Client testimonials" className="bg-white">
        <div className="wrap pt-0 pb-[clamp(88px,11vw,160px)]">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Row 1: Video 1, T[0], T[1] */}
            <figure data-reveal className="group relative overflow-hidden rounded-2xl border border-line bg-navy transition-all duration-300 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.2)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src="/client-1.png" alt="Michael Reeves video testimonial" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm ring-2 ring-white/30 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="size-7 translate-x-0.5 fill-white" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z" /></svg>
                  </div>
                </div>
              </div>
              <figcaption className="flex items-center gap-4 p-5">
                <Monogram name="Michael Reeves" />
                <div className="min-w-0">
                  <span className="block text-[14px] font-medium text-white leading-tight">Michael Reeves</span>
                  <span className="block text-[13px] text-white/60 mt-0.5">CEO · NovaMed Group</span>
                </div>
                <span className="ml-auto shrink-0 rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-wider text-white/60">Pharma</span>
              </figcaption>
            </figure>

            {TESTIMONIALS.slice(0, 2).map((t, i) => (
              <figure key={i} data-reveal className="group flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:border-accent/20 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.12)]">
                <QuoteIcon />
                <blockquote className="flex-1">
                  <p className="text-[15px] leading-relaxed text-ink">{t.quote}</p>
                </blockquote>
                <div className="h-px bg-line" />
                <figcaption className="flex items-center gap-4">
                  <Monogram name={t.name} />
                  <div className="min-w-0">
                    <span className="block text-[14px] font-medium text-navy leading-tight">{t.name}</span>
                    <span className="block text-[13px] text-mute mt-0.5">{t.title} · {t.company}</span>
                  </div>
                  <span className="ml-auto shrink-0 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-mute">{t.industry}</span>
                </figcaption>
              </figure>
            ))}

            {/* Row 2: T[2], Video 2, T[3] */}
            {[TESTIMONIALS[2]].map((t, i) => (
              <figure key={i + 2} data-reveal className="group flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:border-accent/20 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.12)]">
                <QuoteIcon />
                <blockquote className="flex-1">
                  <p className="text-[15px] leading-relaxed text-ink">{t.quote}</p>
                </blockquote>
                <div className="h-px bg-line" />
                <figcaption className="flex items-center gap-4">
                  <Monogram name={t.name} />
                  <div className="min-w-0">
                    <span className="block text-[14px] font-medium text-navy leading-tight">{t.name}</span>
                    <span className="block text-[13px] text-mute mt-0.5">{t.title} · {t.company}</span>
                  </div>
                  <span className="ml-auto shrink-0 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-mute">{t.industry}</span>
                </figcaption>
              </figure>
            ))}

            <figure data-reveal className="group relative overflow-hidden rounded-2xl border border-line bg-navy transition-all duration-300 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.2)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src="/client-2.jpg" alt="Linda Vasquez video testimonial" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm ring-2 ring-white/30 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="size-7 translate-x-0.5 fill-white" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z" /></svg>
                  </div>
                </div>
              </div>
              <figcaption className="flex items-center gap-4 p-5">
                <Monogram name="Linda Vasquez" />
                <div className="min-w-0">
                  <span className="block text-[14px] font-medium text-white leading-tight">Linda Vasquez</span>
                  <span className="block text-[13px] text-white/60 mt-0.5">VP of Engineering · CoreStack Inc.</span>
                </div>
                <span className="ml-auto shrink-0 rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-wider text-white/60">SaaS</span>
              </figcaption>
            </figure>

            {TESTIMONIALS.slice(3).map((t, i) => (
              <figure key={i + 3} data-reveal className="group flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:border-accent/20 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.12)]">
                <QuoteIcon />
                <blockquote className="flex-1">
                  <p className="text-[15px] leading-relaxed text-ink">{t.quote}</p>
                </blockquote>
                <div className="h-px bg-line" />
                <figcaption className="flex items-center gap-4">
                  <Monogram name={t.name} />
                  <div className="min-w-0">
                    <span className="block text-[14px] font-medium text-navy leading-tight">{t.name}</span>
                    <span className="block text-[13px] text-mute mt-0.5">{t.title} · {t.company}</span>
                  </div>
                  <span className="ml-auto shrink-0 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-mute">{t.industry}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ──────────────────────────────────── */}
      <section aria-labelledby="case-studies-title" className="bg-paper border-t border-line">
        <div className="wrap section-y">

          <div className="flex items-end justify-between gap-6 flex-wrap" data-reveal>
            <div>
              <p className="eyebrow text-accent">Case Studies</p>
              <h2
                id="case-studies-title"
                className="mt-4 text-[clamp(26px,3vw,40px)] font-light leading-[1.15] tracking-[-0.03em] text-navy"
              >
                Real challenges.{" "}
                <span className="text-mute font-extralight">Measurable impact.</span>
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs, i) => (
              <a
                key={i}
                href={cs.href}
                data-reveal
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:border-accent/20 hover:shadow-[0_8px_32px_-12px_rgb(4_21_76/0.12)]"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy/10 transition-opacity duration-300 group-hover:bg-navy/0" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <span className="inline-block rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-mute w-fit">
                    {cs.industry}
                  </span>
                  <h3 className="text-[18px] font-medium leading-snug tracking-[-0.015em] text-navy">
                    {cs.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-mute flex-1">
                    {cs.description}
                  </p>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-accent group-hover:text-navy transition-colors pt-2 border-t border-line">
                    Explore Case Study
                    <Icon name="arrowRight" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* View all CTA */}
          <div className="mt-12 flex justify-center" data-reveal>
            <a
              href="/case-study"
              className="inline-flex items-center gap-2 rounded-full border border-navy px-8 py-3 text-[14px] font-medium text-navy transition-all duration-200 hover:bg-navy hover:text-white"
            >
              View All Case Studies
              <Icon name="arrowRight" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Other divisions ───────────────────────────────── */}
      <section aria-labelledby="divisions-title" className="bg-white border-t border-line">
        <div className="wrap section-y">
          <div data-reveal className="max-w-xl">
            <p className="eyebrow text-accent">Our Companies</p>
            <h2
              id="divisions-title"
              className="mt-4 text-[clamp(26px,3vw,40px)] font-light leading-[1.15] tracking-[-0.03em] text-navy"
            >
              More client stories coming soon.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              Client stories from each of our business divisions will be published here as they are verified and approved.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { name: "NewAgeSys Clinical", desc: "Testimonials from pharma sponsors, biotech firms, and clinical-trial teams served by NewAgeSys Clinical.", href: "https://newageclinical.com/" },
              { name: "NewAgeSys Systems", desc: "Testimonials from federal and state facility clients served by NewAgeSys Systems.", href: "https://www.newagesystems.com/" },
              { name: "NAS Recruitment", desc: "Testimonials from Fortune 1000 companies and candidates placed through NewAgeSys's recruiting division.", href: "https://www.newagesys.com/" },
            ].map((d) => (
              <div key={d.name} data-reveal className="rounded-2xl border border-dashed border-line p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[16px] font-medium text-navy">{d.name}</h3>
                  <span className="shrink-0 rounded-full bg-paper px-3 py-1 text-[11px] uppercase tracking-wider text-mute">
                    Soon
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">{d.desc}</p>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-navy"
                >
                  Visit site
                  <Icon name="arrowUpRight" className="size-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageShell>
  );
}
