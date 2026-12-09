"use client";

import { useEffect, useRef, useState } from "react";
import ArrowLink from "@/components/ArrowLink";

export default function CareerHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    video.play().catch(() => {
      // Autoplay blocked — video stays paused; overlay still provides bg.
    });
  }, [reducedMotion]);

  return (
    <section
      id="top"
      aria-label="Career hero"
      className="on-dark relative overflow-hidden pt-[76px] text-white"
    >
      {/* ── Background layer ── */}
      <div className="absolute inset-0 bg-navy" aria-hidden="true">
        {!reducedMotion && (
          <video
            ref={videoRef}
            src="/About_video.mp4"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            poster=""
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Gradient overlay — ensures text legibility over any frame */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-navy/30" />
        {/* Radial accent glow (matches site design language) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,rgb(26_71_208/0.45),transparent_60%)]" />
      </div>

      {/* ── Foreground content ── */}
      <div className="wrap relative section-y">
        <p className="eyebrow mb-6 text-ice/80">Careers at NewAgeSys</p>
        <h1 className="display text-[clamp(42px,6vw,88px)] max-w-3xl">
          Build What&apos;s Next —{" "}
          <span className="text-ice">JOIN US TODAY!</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[clamp(16px,1.6vw,20px)] leading-relaxed text-white/70">
          At NewAgeSys, we believe that great technology begins with great
          people. Here, every individual has the opportunity to grow, take
          ownership, and make an impact.
        </p>
        <div className="mt-10">
          <ArrowLink href="#open-roles" variant="light">
            View open roles
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
