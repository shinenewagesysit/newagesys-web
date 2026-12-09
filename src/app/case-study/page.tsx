"use client";

import { useState } from "react";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Icon from "@/components/Icon";

/* ─── Data ───────────────────────────────────────────────────── */

type CaseStudy = {
  title: string;
  client: string;
  image: string;
  href: string;
};

const ALL_STUDIES: CaseStudy[] = [
  {
    title: "Community-Focused Social App",
    client: "Local IL",
    image: "/case-studies/local-il.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Shipment Tracking Application",
    client: "Town Connect Network",
    image: "/case-studies/town-connect.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Driving School App to Streamline Operations",
    client: "Eco Auto School",
    image: "/case-studies/eco-auto.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Affiliate Platform for Sales & Hiring",
    client: "Bungee",
    image: "/case-studies/bungee.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Recruitment Operations Management CRM",
    client: "JobzMachine",
    image: "/case-studies/jobzmachine.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "AI Chatbot",
    client: "SOOLDD",
    image: "/case-studies/sooldd.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Transport ERP & Mobility App for Process Automation",
    client: "CFT",
    image: "/case-studies/cft.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "On-Demand Liquor Delivery App",
    client: "Moly",
    image: "/case-studies/moly.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "Digital Business Card App With Smart Technology",
    client: "L-card",
    image: "/case-studies/l-card.png",
    href: "https://newagesysit.com/",
  },
  {
    title: "HIPAA-Compliant Digital Health Platform",
    client: "CashDocs",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "Insurance Agent Mobile & Web Application",
    client: "USA Health Advisors",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "AI-Powered Automotive Platform",
    client: "WhipFlip",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "SaaS Real Estate Platform",
    client: "Realficient",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "Cloud CRM and Sales Management Platform",
    client: "Nomo",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "CDL Training Platform",
    client: "Prime Time CDL",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "Personal Safety & Emergency Response App",
    client: "Safety24Our",
    image: "https://images.unsplash.com/photo-1584907797015-7554cd315667?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "On-Demand Junk Removal Booking Platform",
    client: "Junkshot",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
  {
    title: "Faith Community App",
    client: "Prayer Circle",
    image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=800&q=75",
    href: "https://newagesysit.com/",
  },
];

const INITIAL_COUNT = 9;

/* ─── Card ───────────────────────────────────────────────────── */

function PortfolioCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group flex flex-col gap-5 w-full">
      {/* Image */}
      <div className="relative aspect-[397/444] overflow-hidden rounded-2xl bg-paper">
        <Image
          src={study.image}
          alt={study.title}
          fill
          sizes="(min-width: 1280px) 397px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Go button */}
        <a
          href={study.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View case study: ${study.title}`}
          className="absolute top-5 right-5 flex size-12 items-center justify-center rounded-[24px] bg-white shadow-sm transition-transform duration-300 group-hover:scale-110"
        >
          <Icon name="arrowUpRight" className="size-5 text-navy" />
        </a>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-3 pt-1.5">
        <h2 className="text-[24px] font-normal leading-[1.25] tracking-[-0.015em] text-navy line-clamp-2">
          {study.title}
        </h2>
        <p className="font-mono text-[13px] uppercase tracking-[0.12em] leading-[1.4] text-mute">
          W/ {study.client}
        </p>
      </div>
    </article>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */

export default function CaseStudyPage() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? ALL_STUDIES : ALL_STUDIES.slice(0, INITIAL_COUNT);

  return (
    <PageShell>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 32s linear infinite; }
      `}</style>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="bg-white pt-[76px]">
        <div className="wrap pt-[110px] pb-[72px] flex flex-col gap-7">
          <p className="eyebrow text-mute">— Case Studies</p>

          <h1 className="text-[clamp(48px,6vw,86px)] font-light leading-[1.02] tracking-[-0.035em] text-navy">
            Innovative apps<br />in action.
          </h1>

          <div className="flex items-end justify-between gap-6 flex-wrap">
            <p className="max-w-[440px] text-[17px] leading-relaxed text-mute">
              Discover the strategies and solutions behind our projects and the impact they create for real users.
            </p>
            <div className="flex flex-wrap gap-2">
              {["39 Case Studies", "300+ Projects", "500+ Clients"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-navy/20 px-3 py-[7px] text-[10.5px] font-medium uppercase tracking-[0.08em] text-navy"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-navy/10" />
        </div>
      </section>

      {/* ── Case Grid ────────────────────────────────────────── */}
      <section className="bg-white" aria-label="Case studies">
        <div className="wrap py-6">
          <div className="grid grid-cols-1 gap-y-14 gap-x-7 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((study) => (
              <PortfolioCard key={study.client} study={study} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Load More ────────────────────────────────────────── */}
      {!showAll && (
        <div className="flex justify-center bg-white pb-20 pt-12">
          <button
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-3 rounded-full bg-navy px-6 h-12 text-[15px] font-medium text-white tracking-[-0.01em] transition-opacity hover:opacity-90"
          >
            Load more case studies
            <Icon name="arrowRight" className="size-5" />
          </button>
        </div>
      )}

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="bg-white overflow-hidden py-14 border-t border-line">
        <div className="animate-marquee flex gap-16 whitespace-nowrap" style={{ width: "max-content" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex items-center gap-16">
              <span
                className={`text-[clamp(48px,6.6vw,96px)] font-light leading-none tracking-[-0.03em] text-navy${i % 2 === 1 ? " opacity-30" : ""}`}
              >
                You&apos;re in good company
              </span>
              <span className="size-3.5 rounded-full bg-navy inline-block shrink-0" />
            </span>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
