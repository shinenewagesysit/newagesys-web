"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { NAV, LINKS, DIVISIONS } from "@/content/site";
import { getLenis, NAV_HEIGHT } from "./SmoothScroll";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (isHome) {
      const hero = document.getElementById("top");
      const onScroll = () => {
        const heroBottom = hero ? hero.getBoundingClientRect().bottom : window.innerHeight;
        setSolid(heroBottom <= NAV_HEIGHT);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    } else {
      setSolid(true);
    }
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };
  }, [open]);

  const onDark = !solid;

  return (
    <>
      <header
        data-tone={solid ? "solid" : "transparent"}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ease-out-expo ${
          solid ? "bg-white/90 text-navy shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent text-white"
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <a href="/" className="flex shrink-0 items-center" aria-label="NewAgeSys, go to homepage">
            <Logo className="h-6 w-auto lg:h-[30px]" />
          </a>

          <nav aria-label="Primary" className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center gap-8 text-[14px] font-medium">
              {NAV.map((n) => {
                const isActive = pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href));
                return (
                  <li key={n.label}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative block py-2 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:bg-current after:transition-transform after:duration-500 after:ease-out-expo ${
                        isActive
                          ? "after:origin-left after:scale-x-100"
                          : "after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100"
                      }`}
                    >
                      {n.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={LINKS.contact}
              className={`hidden h-10 items-center rounded-full px-5 text-[14px] font-medium transition-colors duration-300 sm:inline-flex ${
                onDark ? "bg-white text-navy hover:bg-ice" : "bg-navy text-white hover:bg-accent"
              }`}
            >
              Contact us
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-full lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <Icon name={open ? "close" : "menu"} className="size-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="on-dark fixed inset-0 z-40 overflow-y-auto bg-navy pt-[96px] text-white lg:hidden"
        data-lenis-prevent
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-12 pb-10">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {NAV.map((n) => {
                const isActive = pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href));
                return (
                  <li key={n.label}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between py-4 text-3xl font-light tracking-tight ${isActive ? "text-ice" : ""}`}
                    >
                      {n.label}
                      <Icon name="arrowRight" className="size-6 opacity-50" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4 text-white/50">Our companies</p>
            <ul className="grid grid-cols-2 gap-3">
              {DIVISIONS.map((d) => (
                <li key={d.name}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 p-4">
                    <span className="block text-[15px] font-medium">{d.name}</span>
                    <span className="block text-[13px] text-white/60">{d.focus}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={LINKS.contact} className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-white font-medium text-navy">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
