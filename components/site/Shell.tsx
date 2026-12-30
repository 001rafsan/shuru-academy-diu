"use client";
import Lenis from "lenis";
import { Check } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { load, useStore } from "@/lib/store";
import { useLang } from "../ui/Lang";
import { Header } from "./Header";
/** Header, soft scrolling with the mouse wheel, and the short message at the bottom */
export function Shell({ children }: { children: ReactNode }) {
  const note = useStore((x) => x.note), { s } = useLang(), path = usePathname();
  useEffect(load, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.13, anchors: { offset: -90 } }), stop = () => l.stop(), go = () => l.start(); let id = requestAnimationFrame(function f(t) { l.raf(t); id = requestAnimationFrame(f); });
    addEventListener("scroll-lock", stop); addEventListener("scroll-free", go); (window as unknown as { lenis?: Lenis }).lenis = l;
    return () => { cancelAnimationFrame(id); removeEventListener("scroll-lock", stop); removeEventListener("scroll-free", go); l.destroy(); delete (window as unknown as { lenis?: Lenis }).lenis; };
  }, []);
  useEffect(() => { if (!location.hash) (window as unknown as { lenis?: Lenis }).lenis?.scrollTo(0, { immediate: true, force: true }); }, [path]);
  return <><a href="#main" className="btn btn-ink fixed left-4 top-3 z-[80] -translate-y-24 focus:translate-y-0">{s(["Skip to the content", "মূল লেখায় যান"])}</a><Header /><main id="main" tabIndex={-1} className="min-h-[60svh] outline-none">{children}</main>
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[96px] z-[70] flex justify-center px-4 lg:bottom-7">{note && <p key={note.id} className="pop flex items-center gap-3 rounded-full bg-ink py-3 pl-3.5 pr-6 text-[15.5px] font-semibold text-white shadow-xl"><span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-sun text-ink"><Check size={16} strokeWidth={3} /></span>{note.text}</p>}</div></>;
}
