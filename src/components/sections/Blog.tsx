import Image from "next/image";
import { POSTS, LINKS } from "@/content/site";
import SplitWords from "../SplitWords";
import ArrowLink from "../ArrowLink";

export default function Blog() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="section-y bg-paper">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-accent" data-reveal>Insights</p>
            <SplitWords
              id="insights-title"
              text={"Notes on talent, technology\nand the way we work."}
              className="display mt-5 text-[clamp(34px,4.2vw,60px)] text-navy"
            />
          </div>
          <div data-reveal>
            <ArrowLink href={LINKS.blog} variant="ghost" icon="arrowRight">
              All articles
            </ArrowLink>
          </div>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {POSTS.map((p) => (
            <li key={p.href} data-reveal>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width:768px) 31vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
                <p className="mt-6 flex items-center gap-3 text-[13px] text-mute">
                  <span className="rounded-full bg-white px-3 py-1 font-medium text-accent">{p.tag}</span>
                  <time>{p.date}</time>
                </p>
                <h3 className="mt-4 text-[21px] leading-[1.3] tracking-[-0.015em] text-navy">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px]">
                    {p.title}
                  </span>
                </h3>
                <span className="mt-6 text-[14px] font-medium text-navy/70 transition-colors group-hover:text-accent">
                  Read article →
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
