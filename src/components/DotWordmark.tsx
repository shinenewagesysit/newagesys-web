"use client";

import { useEffect, useRef } from "react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./Logo";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * The NewAgeSys wordmark rebuilt as a dot matrix from the real logo paths.
 * Dots near the pointer swell and brighten, then fade back.
 * Static (but complete) under reduced motion; idle when off screen.
 */
export default function DotWordmark({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = prefersReducedMotion();

    let dots: { x: number; y: number; v: number }[] = [];
    let gap = 8;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = false;

    const sample = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gap = w < 640 ? 4.5 : w < 1100 ? 6.5 : 8;

      // Rasterise the logo offscreen, then keep a dot wherever the grid lands on ink.
      const off = document.createElement("canvas");
      off.width = Math.ceil(w);
      off.height = Math.ceil(h);
      const o = off.getContext("2d")!;
      const s = w / LOGO_VIEWBOX.w;
      o.save();
      o.translate(0, (h - LOGO_VIEWBOX.h * s) / 2);
      o.scale(s, s);
      o.fillStyle = "#000";
      LOGO_PATHS.forEach((d) => o.fill(new Path2D(d)));
      o.restore();
      const data = o.getImageData(0, 0, off.width, off.height).data;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const a = data[(Math.floor(y) * off.width + Math.floor(x)) * 4 + 3];
          if (a > 120) dots.push({ x, y, v: 0 });
        }
      }
      // Resizing the backing store clears it, so always repaint after sampling.
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.max(120, w * 0.11);
      let moving = false;
      for (const d of dots) {
        let t = 0;
        if (pointer.active) {
          const dist = Math.hypot(d.x - pointer.x, d.y - pointer.y);
          t = dist < R ? 1 - dist / R : 0;
          t = t * t * (3 - 2 * t);
        }
        d.v += (t - d.v) * 0.14;
        if (Math.abs(t - d.v) > 0.004) moving = true;
        const r = gap * (0.2 + d.v * 0.28);
        const a = 0.22 + d.v * 0.78;
        // Blend from ice-blue toward white as the dot heats up.
        const c = Math.round(157 + d.v * 98);
        const c2 = Math.round(182 + d.v * 73);
        ctx.fillStyle = `rgba(${c},${c2},255,${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      return moving;
    };

    const loop = () => {
      const moving = draw();
      raf = moving || pointer.active ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf && visible && !reduced) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
      kick();
    };
    const onLeave = () => {
      pointer.active = false;
      kick();
    };

    const ro = new ResizeObserver(() => sample());
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    if (!reduced) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("pointercancel", onLeave);
    }
    sample();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`block w-full touch-pan-y ${className}`} aria-hidden="true" />;
}
