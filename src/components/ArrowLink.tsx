import Icon from "./Icon";

type Variant = "solid" | "light" | "ghost" | "ghost-dark" | "text" | "text-dark";

const styles: Record<Variant, string> = {
  solid: "bg-navy text-white hover:bg-accent",
  light: "bg-white text-navy hover:bg-ice",
  ghost: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "ghost-dark": "border border-white/30 text-white hover:bg-white hover:text-navy",
  text: "text-navy px-0! h-auto!",
  "text-dark": "text-white px-0! h-auto!",
};

/** Pill link with an arrow that slides on hover. External links open in a new tab. */
export default function ArrowLink({
  href,
  children,
  variant = "solid",
  external,
  className = "",
  icon = "arrowUpRight",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  icon?: "arrowUpRight" | "arrowRight";
}) {
  const isExternal = external ?? /^https?:/.test(href);
  const isText = variant === "text" || variant === "text-dark";
  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center gap-3 rounded-full px-6 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      <span className={isText ? "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px]" : ""}>
        {children}
      </span>
      <span className="relative inline-flex size-5 overflow-hidden" aria-hidden="true">
        <Icon name={icon} className="size-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-full group-hover:-translate-y-full" />
        <Icon name={icon} className="absolute inset-0 size-5 -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
      {isExternal ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}
