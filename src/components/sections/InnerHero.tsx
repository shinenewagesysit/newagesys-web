import ArrowLink from "../ArrowLink";

interface InnerHeroProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  cta?: { label: string; href: string };
  dark?: boolean;
}

export default function InnerHero({ eyebrow, title, titleAccent, subtitle, cta, dark = true }: InnerHeroProps) {
  return (
    <section
      id="top"
      className={`relative overflow-hidden pt-[76px] ${dark ? "on-dark bg-navy text-white" : "bg-paper text-navy"}`}
    >
      {dark && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,rgb(26_71_208/0.5),transparent_60%)]" />
      )}
      <div className="wrap relative section-y">
        {eyebrow && (
          <p className={`eyebrow mb-6 ${dark ? "text-ice/80" : "text-accent"}`}>{eyebrow}</p>
        )}
        <h1 className="display text-[clamp(42px,6vw,88px)] max-w-3xl">
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className={dark ? "text-ice" : "text-accent"}>{titleAccent}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p className={`mt-6 max-w-2xl text-[clamp(16px,1.6vw,20px)] leading-relaxed ${dark ? "text-white/70" : "text-mute"}`}>
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-10">
            <ArrowLink href={cta.href} variant={dark ? "light" : "solid"}>
              {cta.label}
            </ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}
