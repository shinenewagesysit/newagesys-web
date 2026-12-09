import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Awards from "@/components/sections/Awards";
import SocialFollow from "@/components/SocialFollow";
import ArrowLink from "@/components/ArrowLink";
import Icon from "@/components/Icon";
import CareerHero from "./CareerHero";

export const metadata: Metadata = {
  title: "Career — NewAgeSys Solutions",
  description:
    "Build what's next at NewAgeSys. We're hiring across software, recruiting, clinical data, and government facility services. Fresh graduates and experienced professionals welcome.",
};

const OPEN_ROLES = [
  { title: "Software Engineer", location: "Kochi, India", type: "Full-time", dept: "Engineering" },
  { title: "Recruitment Specialist", location: "Princeton, NJ / Remote", type: "Full-time", dept: "Recruiting" },
  { title: "Business Analyst", location: "Kochi, India", type: "Full-time", dept: "Consulting" },
  { title: "QA Engineer", location: "Kochi, India", type: "Full-time", dept: "Engineering" },
  { title: "Mobile App Developer", location: "Kochi, India", type: "Full-time", dept: "Engineering" },
  { title: "Clinical Data Manager", location: "USA (Remote)", type: "Full-time", dept: "Clinical" },
];

const ENTRY_TRACKS = [
  {
    icon: "users",
    title: "Fresh Graduates",
    body: "No experience? No problem. We hire motivated graduates and equip them with the skills and mentorship to grow fast in their chosen field.",
  },
  {
    icon: "phoneApp",
    title: "IT & Tech Internships",
    body: "Hands-on internships in software development, QA, mobile apps, and AI — working alongside experienced engineers on live client projects.",
  },
  {
    icon: "testTube",
    title: "Business & Operations",
    body: "Entry-level openings in recruitment, business analysis, and project coordination for graduates looking to build client-facing careers.",
  },
];

export default function CareerPage() {
  return (
    <PageShell>
      {/* Hero */}
      <CareerHero />

      {/* Culture Intro */}
      <section aria-labelledby="culture-title" className="bg-white">
        <div className="wrap section-y">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-24 lg:items-center">
            <div className="lg:col-span-6" data-reveal>
              <p className="eyebrow text-accent">Our Culture</p>
              <h2 id="culture-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                Collaboration, learning, and shared ambition.
              </h2>
              <p className="mt-6 text-[16px] leading-relaxed text-mute">
                Our growth is driven by a culture of collaboration, continuous learning, and shared ambition. We encourage our people to explore new ideas, embrace challenges, and bring their skills and perspectives together to create meaningful solutions.
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-mute">
                Together, we build stronger teams, deliver better solutions, and shape what comes next.
              </p>
            </div>
            <div className="relative lg:col-span-6" data-reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper">
                <Image
                  src="/events/audience-cheering.jpg"
                  alt="NewAgeSys team celebrating together"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Entry-Level & Internships */}
      <section aria-labelledby="entry-title" className="bg-paper border-y border-line">
        <div className="wrap section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <p className="eyebrow text-accent">Fresh Talent</p>
              <h2 id="entry-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                Entry-level opportunities & internships.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-mute">
                We actively invest in emerging talent. If you are a graduate or final-year student eager to build a career in IT, recruiting, or business, NewAgeSys offers structured tracks to get you started and growing from day one.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
            {ENTRY_TRACKS.map((t, i) => (
              <div key={t.title} data-reveal className="group flex flex-col gap-8 bg-white p-8 transition-colors duration-500 hover:bg-navy hover:text-white">
                <span className="text-[clamp(48px,5vw,72px)] font-extralight leading-none tracking-[-0.05em] text-accent transition-colors group-hover:text-ice">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-navy transition-colors group-hover:text-white">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute transition-colors group-hover:text-white/70">
                    {t.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" aria-labelledby="roles-title" className="bg-white">
        <div className="wrap section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow text-accent">Open Positions</p>
              <h2 id="roles-title" className="mt-4 text-[clamp(28px,3.2vw,44px)] font-light leading-[1.15] tracking-[-0.03em] text-navy">
                Find your place at NewAgeSys.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[15px] text-mute">
                Don't see a role that fits? Send your CV to{" "}
                <a href="mailto:hr@newagesysindia.com" className="text-accent underline-offset-2 hover:underline">
                  hr@newagesysindia.com
                </a>
              </p>
            </div>
          </div>

          <ul className="mt-12 divide-y divide-line rounded-2xl border border-line overflow-hidden">
            {OPEN_ROLES.map((r) => (
              <li key={r.title} data-reveal>
                <a
                  href="mailto:hr@newagesysindia.com"
                  className="group flex flex-col gap-3 p-6 transition-colors hover:bg-paper sm:flex-row sm:items-center sm:justify-between md:px-8"
                >
                  <div>
                    <span className="block text-[18px] font-medium text-navy">{r.title}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-mute">
                      <span>{r.location}</span>
                      <span className="rounded-full bg-paper px-3 py-0.5 text-[12px] font-medium uppercase tracking-wider text-accent">
                        {r.dept}
                      </span>
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[14px] font-medium text-accent group-hover:text-navy">
                    Apply now
                    <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership Message */}
      <section aria-labelledby="leadership-title" className="bg-navy on-dark text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgb(26_71_208/0.4),transparent_60%)]" />
        <div className="wrap relative section-y">
          <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow text-ice/80">From the Leadership</p>
              <blockquote className="mt-6">
                <p className="text-[clamp(20px,2.4vw,30px)] font-light leading-[1.4] tracking-[-0.02em] text-white/90">
                  "We believe the future belongs to those who keep evolving. At NewAgeSys, our journey is driven by innovation, strong partnerships, and the people who make every milestone possible. Together, we look forward to making what's next possible."
                </p>
                <footer className="mt-8">
                  <cite className="not-italic">
                    <span className="block text-[18px] font-medium text-white">Deepak Prakash</span>
                    <span className="block text-[14px] text-white/60">General Manager, NewAgeSys IT</span>
                  </cite>
                </footer>
              </blockquote>
            </div>
            <div className="lg:col-span-4 lg:col-start-9" data-reveal>
              <div className="relative aspect-[3/4] max-w-[320px] overflow-hidden rounded-2xl bg-white/10">
                <Image
                  src="/events/award-presentation-2.jpg"
                  alt="Deepak Prakash, General Manager at NewAgeSys IT"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <Awards />

      {/* Social Follow */}
      <SocialFollow />
    </PageShell>
  );
}
