import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ArrowLink from "@/components/ArrowLink";

export const metadata: Metadata = {
  title: "Services — NewAgeSys Solutions",
  description:
    "NewAgeSys's full range of services — software development, IT recruitment, clinical data, and government facility solutions. Full page coming soon.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="flex min-h-[80svh] flex-col items-center justify-center bg-white px-6 pb-[160px] pt-[calc(76px+160px)] text-center">
        {/* Animated ring */}
        <div className="relative mb-10 flex items-center justify-center">
          <span className="absolute inline-flex size-28 animate-ping rounded-full bg-accent/10" />
          <span className="relative flex size-20 items-center justify-center rounded-full border border-line bg-paper">
            <svg
              className="size-8 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.654-4.655m5.898-5.898a3.5 3.5 0 1 1-4.95 4.95l-1.32-1.32"
              />
            </svg>
          </span>
        </div>

        <p className="eyebrow text-accent">Services</p>

        <h1 className="mt-5 text-[clamp(32px,5vw,64px)] font-light leading-[1.1] tracking-[-0.04em] text-navy max-w-2xl">
          This page is under construction.
        </h1>

        <p className="mt-5 max-w-md text-[clamp(15px,1.4vw,18px)] leading-relaxed text-mute">
          We're building something great here. In the meantime, feel free to reach out and we'll walk you through everything NewAgeSys has to offer.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <ArrowLink href="/contact" variant="solid">
            Get in touch
          </ArrowLink>
          <ArrowLink href="/" variant="ghost">
            Back to home
          </ArrowLink>
        </div>
      </section>
    </PageShell>
  );
}
