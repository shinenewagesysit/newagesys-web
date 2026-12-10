import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Icon from "@/components/Icon";
import { ContactForm, ScrollToForm } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — NewAgeSys Solutions",
  description:
    "Connect with NewAgeSys. Send a message, call us, or visit our offices in Princeton, NJ and Kochi, India.",
};

/* ─── Data ───────────────────────────────────────────────────── */

const STATS = [
  { value: "1994",       label: "Year Founded"          },
  { value: "500+",       label: "Clients Worldwide"     },
  { value: "300+",       label: "Projects Delivered"    },
  { value: "AI‑Powered", label: "Solutions & Services", small: true },
];

const OFFICES = [
  {
    country: "United States",
    address: "125 Village Blvd, Suite 310\nPrinceton, NJ 08540",
    phones: [
      { label: "+1 609-919-9800",  href: "tel:+16099199800" },
      { label: "+1-888-863-9243",  href: "tel:+18888639243" },
    ],
    email: { label: "contact@newagesys.com", href: "mailto:contact@newagesys.com" },
  },
  {
    country: "India",
    address: "Carnival Infopark, Kakkanad\nKochi 682042, Kerala",
    phones: [
      { label: "+91 484-298-3032", href: "tel:+914842983032" },
      { label: "+91 989-560-4751", href: "tel:+919895604751" },
    ],
    email: { label: "hr@newagesysindia.com", href: "mailto:hr@newagesysindia.com" },
  },
];

/* ─── Page ───────────────────────────────────────────────────── */

export default function ContactPage() {
  return (
    <PageShell>

      {/* ── 1. Hero + Contact Form (combined, navy) ───────── */}
      <section
        id="contact-form"
        className="on-dark relative overflow-hidden bg-navy pt-[76px] text-white"
      >
        <Image
          src="/contact-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center mix-blend-multiply opacity-60"
        />
        <div className="pointer-events-none absolute inset-0 bg-navy/40" />

        <div className="wrap relative section-y">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">

            {/* Left: copy + trust signals */}
            <div className="lg:flex-1" data-reveal>
              <p className="eyebrow text-ice/70">Contact</p>
              <h1
                className="mt-5 text-[clamp(44px,6.5vw,96px)] font-light leading-[1.0] tracking-[-0.04em]"
              >
                Start a<br />conversation.
              </h1>
              <p className="mt-6 text-[clamp(15px,1.4vw,18px)] leading-relaxed text-white/65 max-w-sm">
                Tell us about your project, your challenges, or simply say hello. Our team reviews every message and responds within one business day.
              </p>

              <ul className="mt-10 space-y-3">
                {[
                  "SOC 2 Compliant",
                  "GDPR Ready",
                  "30-year track record",
                  "500+ clients served",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[17px] text-white">
                    <span className="size-1.5 shrink-0 rounded-full bg-ice" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form (directly on navy, no card) */}
            <div className="w-full lg:w-[560px] lg:shrink-0" data-reveal>
              <ContactForm />
              <p className="mt-4 text-[13px] text-white/50 pl-1">
                We reply within one business day.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. Contact Options ────────────────────────────── */}
      <section className="bg-white">
        <div className="wrap section-y">

          <h2
            className="text-[clamp(28px,3.5vw,48px)] font-light leading-[1.1] tracking-[-0.03em] text-navy"
            data-reveal
          >
            Prefer a different way to start?
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            {/* Card 1 — Send a Message */}
            <div data-reveal className="flex flex-col gap-5 rounded-2xl bg-paper p-7 md:p-8">
              <p className="text-[20px] font-medium tracking-[0.1em] text-accent">01</p>
              <div className="flex-1">
                <h3 className="text-[20px] font-semibold leading-tight tracking-tight text-navy">
                  Send a Message
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">
                  Fill out our contact form and a team member will get back to you within one business day.
                </p>
              </div>
              <ScrollToForm>Send a Message</ScrollToForm>
            </div>

            {/* Card 2 — Call Us */}
            <div data-reveal className="flex flex-col gap-5 rounded-2xl bg-paper p-7 md:p-8">
              <p className="text-[20px] font-medium tracking-[0.1em] text-accent">02</p>
              <div className="flex-1">
                <h3 className="text-[20px] font-semibold leading-tight tracking-tight text-navy">
                  Call Us
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">
                  Speak directly with our team. Available Monday–Friday, 9am–6pm EST and IST.
                </p>
              </div>
              <a
                href="tel:+16099199800"
                className="inline-flex items-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent"
              >
                Call Now
                <Icon name="arrowUpRight" className="size-3.5" />
              </a>
            </div>

            {/* Card 3 — Email Us */}
            <div data-reveal className="flex flex-col gap-5 rounded-2xl bg-paper p-7 md:p-8">
              <p className="text-[20px] font-medium tracking-[0.1em] text-accent">03</p>
              <div className="flex-1">
                <h3 className="text-[20px] font-semibold leading-tight tracking-tight text-navy">
                  Email Us
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">
                  Drop us a line anytime. We respond to every message, usually within 24 hours.
                </p>
              </div>
              <a
                href="mailto:contact@newagesys.com"
                className="inline-flex items-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent"
              >
                Send an Email
                <Icon name="arrowUpRight" className="size-3.5" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. Statistics ─────────────────────────────────── */}
      {/* Figma: outer section is white/transparent; only the inner rounded container is navy */}
      <section aria-label="NewAgeSys at a glance" className="bg-white">
        <div className="wrap">
          <div className="overflow-hidden rounded-[20px] bg-navy text-white">
            <div className="grid grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  data-reveal
                  className="flex flex-col items-center justify-center gap-3 py-16 px-8"
                >
                  <span
                    className={`font-extralight leading-none tracking-[-0.04em] text-white text-center ${
                      s.small
                        ? "text-[clamp(22px,2.5vw,36px)]"
                        : "text-[clamp(38px,4.5vw,54px)]"
                    }`}
                  >
                    {s.value}
                  </span>
                  <span className="text-[13px] tracking-[0.5px] text-ice/70 text-center">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Office Locations ───────────────────────────── */}
      <section aria-labelledby="offices-title" className="bg-white">
        <div className="wrap section-y">
          <div data-reveal>
            <h2
              id="offices-title"
              className="text-[clamp(32px,3.5vw,48px)] font-light leading-[1.1] tracking-[-0.03em] text-navy"
            >
              Our Offices
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {OFFICES.map((o) => (
              <address
                key={o.country}
                data-reveal
                className="flex flex-col gap-4 rounded-2xl bg-paper p-8 not-italic md:p-10"
              >
                <h3 className="text-[18px] font-semibold leading-tight text-navy">
                  {o.country}
                </h3>

                <p className="text-[14px] leading-relaxed text-mute whitespace-pre-line">
                  {o.address}
                </p>

                <div className="space-y-1">
                  {o.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="block text-[14px] text-mute transition-colors hover:text-navy"
                    >
                      {p.label}
                    </a>
                  ))}
                  <a
                    href={o.email.href}
                    className="block text-[14px] text-accent transition-colors hover:text-navy"
                  >
                    {o.email.label}
                  </a>
                </div>
              </address>
            ))}
          </div>
        </div>
      </section>

    </PageShell>
  );
}
