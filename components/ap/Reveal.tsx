"use client";
import { useEffect, useRef } from "react";

export default function Reveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("js");
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    el.querySelectorAll(".shead,.pcard,.figure,.body2,.meta,.close .cgrid").forEach((n) => {
      n.classList.add("rv");
      io.observe(n);
    });
    el.querySelectorAll(".mask").forEach((n) => io.observe(n));

    const pin = el.querySelector(".pin") as HTMLElement | null;
    const scene = pin ? (pin.querySelector(".scene") as HTMLElement | null) : null;
    const state = scene ? (scene.querySelector(".state") as HTMLElement | null) : null;
    const prev = scene ? (scene.querySelector(".prev") as HTMLElement | null) : null;
    const bar = scene ? (scene.querySelector(".scrub .bar i") as HTMLElement | null) : null;
    const pct = scene ? (scene.querySelector(".scrub span:last-child") as HTMLElement | null) : null;
    let target = 0, cur = 0, raf: number | null = null;

    const render = () => {
      raf = null;
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) > 0.001) raf = requestAnimationFrame(render);
      if (state && state.firstChild) state.firstChild.nodeValue = (82.18 - 6.57 * Math.min(1, cur * 1.35)).toFixed(2);
      if (prev) prev.style.opacity = String(Math.max(0, 1 - cur * 2.2));
      if (bar) bar.style.width = (cur * 100).toFixed(1) + "%";
      if (pct) pct.textContent = Math.round(cur * 100) + "%";
    };

    const onScroll = () => {
      if (!pin) return;
      const r = pin.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      target = Math.min(1, Math.max(0, -r.top / (span || 1)));
      if (!raf) raf = requestAnimationFrame(render);
    };

    if (pin) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    return () => {
      io.disconnect();
      if (pin) window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
