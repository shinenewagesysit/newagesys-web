import Image from "next/image";
import { AWARDS } from "@/content/site";
import Icon from "../Icon";

export default function Awards() {
  return (
    <section aria-labelledby="awards-title" className="border-b border-line bg-white">
      <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3" data-reveal>
          <p className="eyebrow flex items-center gap-2 text-accent">
            <Icon name="medal" className="size-4" /> Recognition
          </p>
          <h2 id="awards-title" className="mt-4 text-[26px] font-light leading-[1.15] tracking-[-0.025em] text-navy">
            Three decades of growth, noticed.
          </h2>
        </div>
        <ul className="grid grid-cols-2 gap-px lg:col-span-9 lg:grid-cols-4">
          {AWARDS.map((a) => (
            <li key={a.name} data-reveal className="flex flex-col gap-6 bg-white p-6">
              {/* Fixed-height logo slot keeps the notes on one line across cards. */}
              <span className="flex h-12 items-start">
                <Image
                  src={a.logo.src}
                  alt={a.name}
                  width={a.logo.w}
                  height={a.logo.h}
                  unoptimized
                  className="w-auto max-w-full"
                  style={{ height: a.logo.h }}
                />
              </span>
              <span className="text-[13px] leading-snug text-mute">{a.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
