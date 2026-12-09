import ArrowLink from "./ArrowLink";

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta: { label: string; href: string };
  dark?: boolean;
}

export default function CTABanner({ eyebrow, title, body, cta, dark = false }: CTABannerProps) {
  return (
    <div
      className={`rounded-2xl p-8 md:p-12 ${
        dark ? "on-dark bg-navy text-white" : "bg-paper"
      }`}
      data-reveal
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          {eyebrow && (
            <p className={`eyebrow mb-4 ${dark ? "text-ice/80" : "text-accent"}`}>{eyebrow}</p>
          )}
          <p className={`text-[clamp(22px,2.4vw,32px)] font-light leading-[1.25] tracking-[-0.025em] ${dark ? "text-white" : "text-navy"}`}>
            {title}
          </p>
          {body && (
            <p className={`mt-3 text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-mute"}`}>{body}</p>
          )}
        </div>
        <ArrowLink href={cta.href} variant={dark ? "light" : "solid"} className="shrink-0">
          {cta.label}
        </ArrowLink>
      </div>
    </div>
  );
}
