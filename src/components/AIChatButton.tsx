"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { LINKS } from "@/content/site";

/** Space kept between the button and the footer's bottom bar once it scrolls into view. */
const CLEARANCE = 16;

/**
 * "AI Chat _Floating Button" from Figma: a 64px disc fixed 30px from the right
 * and 40px from the bottom (smaller and tighter on phones). It sits below the
 * header (z-50) and the mobile menu (z-40) so the menu covers it, and rises above the
 * footer's bottom bar so "Back to top" stays clear.
 */
export default function AIChatButton() {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = document.querySelector<HTMLElement>("[data-footer-bar]");
      if (!bar) return;
      const restBottom = window.innerHeight - parseFloat(getComputedStyle(el).bottom);
      const lift = Math.max(0, restBottom - (bar.getBoundingClientRect().top - CLEARANCE));
      el.style.translate = lift ? `0 ${-lift}px` : "";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={LINKS.contact}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NewAgeSys (opens in a new tab)"
      className="fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-4 z-30 block size-14 rounded-full shadow-[0_0_50px_rgb(0_0_0/0.6)] transition-[scale] duration-300 ease-out-expo hover:scale-[1.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:bottom-10 md:right-[30px] md:size-16"
    >
      <Image src="/ai/chat-button.png" alt="" width={64} height={64} className="size-full rounded-full" />
    </a>
  );
}
