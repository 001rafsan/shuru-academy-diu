"use client";
import { useEffect, useRef, useState } from "react";
import type { Course, Lesson } from "@/lib/courses";
import { useLang } from "../ui/Lang";
import { scenes } from "./scenes";
/** One moment of a lesson as a picture */
export function Frame({ c, l, t, className, label }: { c: Course; l: Lesson; t: number; className?: string; label?: string }) {
  const { s } = useLang(), Draw = scenes[l.slug];
  return <svg viewBox="0 0 960 540" className={className} style={{ background: c.tone.bg, color: c.tone.ink, display: "block" }} role="img" aria-label={label ?? s(l.title)}>{Draw && <Draw t={t} c={c.tone} s={s} />}</svg>;
}
/** The animation as a silent loop. It only runs while it is on the screen, and not at all for people who asked for less motion. */
export function Loop({ c, l, className, from = 0, when = "seen", onTime }: { c: Course; l: Lesson; className?: string; from?: number; when?: "seen" | "hover"; onTime?: (t: number) => void }) {
  const box = useRef<HTMLSpanElement>(null), [t, setT] = useState(l.still), tell = useRef(onTime); tell.current = onTime;
  useEffect(() => {
    const el = box.current; if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0, last = 0, now = from, shown = 0; const host = when === "hover" ? el.closest("a") ?? el : el;
    const step = (ms: number) => { id = requestAnimationFrame(step); const d = last ? Math.min(0.1, (ms - last) / 1000) : 0; last = ms; now += d; if (now > l.secs + 1.5) now = 0; if (ms - shown > 33) { shown = ms; setT(Math.min(now, l.secs)); tell.current?.(Math.min(now, l.secs)); } };
    const go = () => { if (!id) { last = 0; id = requestAnimationFrame(step); } }, halt = () => { cancelAnimationFrame(id); id = 0; };
    if (when === "hover") { const inn = () => { now = 0; go(); }, out = () => { halt(); setT(l.still); }; host.addEventListener("pointerenter", inn); host.addEventListener("pointerleave", out); return () => { halt(); host.removeEventListener("pointerenter", inn); host.removeEventListener("pointerleave", out); }; }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? go() : halt()), { threshold: 0.25 }); io.observe(el); return () => { halt(); io.disconnect(); };
  }, [c, l, from, when]);
  return <span ref={box} className="block"><Frame c={c} l={l} t={t} className={className} /></span>;
}
