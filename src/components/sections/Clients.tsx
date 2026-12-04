import Image from "next/image";
import type { CSSProperties } from "react";
import { CLIENT_LOGOS } from "@/content/site";

function LogoRow({ dupe = false }: { dupe?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24 ${dupe ? "marquee-dupe" : ""}`}
      aria-hidden={dupe || undefined}
    >
      {CLIENT_LOGOS.map((l) => (
        <li key={l.name} className="flex h-[88px] shrink-0 items-center">
          <Image
            src={l.src}
            alt={dupe ? "" : l.name}
            width={l.w}
            height={l.h}
            unoptimized
            className="h-[calc(var(--h)*0.75)] w-auto md:h-(--h)"
            style={{ "--h": `${l.h}px` } as CSSProperties}
          />
        </li>
      ))}
    </ul>
  );
}

export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="bg-white py-24 md:pb-[76px] md:pt-32">
      <div className="wrap grid gap-6 md:grid-cols-12 md:items-end">
        <p className="eyebrow text-accent md:col-span-3" data-reveal>Clients</p>
        <h2
          id="clients-title"
          data-reveal
          className="text-[clamp(26px,2.8vw,40px)] font-light leading-[1.15] tracking-[-0.025em] text-navy md:col-span-9"
        >
          Trusted by Fortune 1000 teams across pharma, life sciences, aerospace, telecom and government.
        </h2>
      </div>
      <div className="marquee mt-16 overflow-hidden md:mt-20" data-reveal>
        <div className="marquee-track flex w-max">
          <LogoRow />
          <LogoRow dupe />
        </div>
      </div>
    </section>
  );
}
