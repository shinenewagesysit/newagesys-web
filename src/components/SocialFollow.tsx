import { SOCIALS } from "@/content/site";
import Icon from "./Icon";

export default function SocialFollow({ dark = false }: { dark?: boolean }) {
  return (
    <section
      className={`border-t ${dark ? "border-white/15 bg-navy on-dark text-white" : "border-line bg-paper"}`}
      aria-label="Follow NewAgeSys on social media"
    >
      <div className="wrap flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className={`eyebrow ${dark ? "text-ice/80" : "text-accent"}`}>Stay connected</p>
          <p className={`mt-3 text-[clamp(20px,2.2vw,28px)] font-light leading-tight tracking-[-0.02em] ${dark ? "text-white" : "text-navy"}`}>
            Follow for the latest updates.
          </p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NewAgeSys on ${s.name} (opens in a new tab)`}
                className={`inline-flex size-12 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  dark
                    ? "border-white/20 text-white/80 hover:border-white hover:bg-white hover:text-navy"
                    : "border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white"
                }`}
              >
                <Icon name={s.icon} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
