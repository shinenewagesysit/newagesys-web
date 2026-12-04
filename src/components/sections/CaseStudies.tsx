import Image from "next/image";
import { CASE_STUDIES, LINKS } from "@/content/site";
import SplitWords from "../SplitWords";
import ArrowLink from "../ArrowLink";
import Icon from "../Icon";

export default function CaseStudies() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-accent" data-reveal>Selected work</p>
            <SplitWords id="work-title" text="Case studies" className="display mt-5 text-[clamp(42px,6vw,88px)] text-navy" />
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end" data-reveal>
            <p className="max-w-sm text-[16px] leading-relaxed text-mute md:text-right">
              A few of the programs our companies have delivered, from trial data to cleared facility teams.
            </p>
            <ArrowLink href={LINKS.caseStudies} variant="ghost" icon="arrowRight">
              View all work
            </ArrowLink>
          </div>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-20">
          {CASE_STUDIES.map((c, i) => (
            <li key={c.title} data-reveal className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper" data-clip>
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]"
                  />
                  <span className="absolute right-4 top-4 inline-flex size-11 translate-y-2 items-center justify-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Icon name="arrowUpRight" className="size-5" />
                  </span>
                </div>
                <p className="mt-6 text-[13px] font-medium text-accent">{c.sector}</p>
                <h3 className="mt-2 text-[20px] leading-[1.35] tracking-[-0.015em] text-navy">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px]">
                    {c.title}
                  </span>
                </h3>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
