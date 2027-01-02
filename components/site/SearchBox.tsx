"use client";
import { ArrowUpRight, Play, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cx } from "@/lib/base";
import { local, money } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { hitName, search, type Hit } from "@/lib/search";
import { asShop, useStore } from "@/lib/store";
import { hrefOf } from "../shop/Card";
import { ShopIcon } from "../shop/ShopIcon";
import { useLang } from "../ui/Lang";
export const popular: Record<"en" | "bn", string[]> = { en: ["binary", "calculator", "derivative", "samosa", "backpack", "DNA"], bn: ["বাইনারি", "ক্যালকুলেটর", "ডেরিভেটিভ", "সমুচা", "ব্যাগ", "DNA"] };
/** A small picture for each kind of result */
export function HitPic({ h, size = 48 }: { h: Hit; size?: number }) {
  if (h.type === "product") return <img src={photo(h.p.photo)} alt="" width={size} height={size} className="tile flex-none rounded-[14px] object-contain p-1" style={{ width: size, height: size }} />;
  if (h.type === "shop") return <ShopIcon s={h.s} size={size} />;
  if (h.type === "lesson") return <span className="grid flex-none place-items-center rounded-[14px]" style={{ width: size, height: size, background: h.c.tone.bg, color: h.c.tone.ink }}><Play size={size * 0.36} fill="currentColor" /></span>;
  return <span className="grid flex-none place-items-center rounded-[14px] bg-mist" style={{ width: size, height: size }}><ArrowUpRight size={size * 0.42} /></span>;
}
export const hitHref = (h: Hit) => (h.type === "product" ? hrefOf(h.s, h.p) : h.href);
export function useHits(q: string) { const mine = useStore((x) => x.mine); return useMemo(() => (q.trim() ? search(q, mine ? asShop(mine) : null) : []), [q, mine]); }
export function useHitLine() { const { lang, s } = useLang(); return (h: Hit) => (h.type === "lesson" ? `${h.c.code}, ${s(["free lesson", "ফ্রি লেসন"])}` : h.type === "product" ? `${money(lang, h.p.price)}, ${s(h.s.name)}` : h.type === "shop" ? s(["Shop, {n} products", "দোকান, {n}টা প্রোডাক্ট"], { n: h.s.products.length }) : s(h.line)); }
/** The search of the header, or with `big` the one of the first screen. It looks through lessons, products and shops while you type. */
export function SearchBox({ className, big }: { className?: string; big?: boolean }) {
  const { lang, s } = useLang(), go = useRouter(), id = useId(), [q, setQ] = useState(""), [open, setOpen] = useState(false), [at, setAt] = useState(-1), box = useRef<HTMLFormElement>(null), input = useRef<HTMLInputElement>(null), all = useHits(q), hits = all.slice(0, 7), line = useHitLine(), ask = s(["Search lessons and products", "লেসন আর প্রোডাক্ট খুঁজুন"]);
  useEffect(() => { const f = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); }; addEventListener("pointerdown", f); return () => removeEventListener("pointerdown", f); }, []);
  const leave = (href: string) => { setOpen(false); setQ(""); input.current?.blur(); go.push(local(lang, href)); };
  return (
    <form ref={box} role="search" className={cx("relative text-ink", className)} onSubmit={(e) => { e.preventDefault(); if (at >= 0 && hits[at]) leave(hitHref(hits[at])); else if (q.trim()) leave(`/search?q=${encodeURIComponent(q.trim())}`); }} onBlur={(e) => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget)) setOpen(false); }}>
      <label className={cx("flex items-center gap-3 rounded-full pr-1.5 ring-1 transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-blue", big ? "h-[58px] bg-white pl-5 shadow-[0_18px_40px_-20px_rgba(10,47,107,.55)] ring-line hover:ring-[#b4c1d1]" : "h-[48px] bg-mist pl-4 ring-transparent hover:ring-line")}>
        <Search size={18} className={cx("flex-none text-muted", big && "max-sm:hidden")} />
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setAt(-1); }} onFocus={() => setOpen(true)} placeholder={ask} aria-label={ask} role="combobox" aria-expanded={open} aria-controls={id} aria-activedescendant={at >= 0 ? `${id}-${at}` : undefined} autoComplete="off" enterKeyHint="search"
          onKeyDown={(e) => { if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); setAt((a) => (a + 1) % hits.length); } if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); setAt((a) => (a <= 0 ? hits.length - 1 : a - 1)); } if (e.key === "Escape") { setOpen(false); input.current?.blur(); } }}
          className="min-w-0 flex-1 bg-transparent text-[15.5px] font-medium outline-none placeholder:font-normal placeholder:text-[#5c6b82]" />
        {q && <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} aria-label={s(["Clear", "মুছুন"])} className="grid h-9 w-9 flex-none place-items-center rounded-full hover:bg-line"><X size={17} /></button>}
        {big && <button className="btn btn-sun !min-h-[46px] !px-6 max-sm:!px-5">{s(["Search", "খুঁজুন"])}</button>}
      </label>
      {open && <div id={id} role="listbox" aria-label={ask} data-lenis-prevent className="pop absolute left-0 top-[calc(100%+8px)] z-50 max-h-[min(70vh,560px)] w-full min-w-[min(420px,calc(100vw-32px))] overflow-y-auto rounded-[22px] bg-white p-2 shadow-[0_24px_60px_-12px_rgba(10,47,107,.4),0_0_0_1px_rgba(12,23,48,.07)]">
        {!q.trim() ? <div className="p-3"><p className="mb-3 text-[14.5px] text-muted">{s(["Try one of these", "এগুলো দিয়ে দেখুন"])}</p><div className="flex flex-wrap gap-2">{popular[lang].map((w) => <button key={w} type="button" className="chip !min-h-10 !px-4" onClick={() => { setQ(w); input.current?.focus(); }}>{w}</button>)}</div></div>
          : hits.length ? <>{hits.map((h, i) => <button key={i} type="button" id={`${id}-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => leave(hitHref(h))} className={cx("flex w-full items-center gap-3.5 rounded-2xl p-2 text-left", i === at && "bg-mist")}><HitPic h={h} /><span className="min-w-0 flex-1"><b className="one text-[15.5px] font-semibold leading-snug">{hitName(lang, h)}</b><span className="one text-[14px] text-muted">{line(h)}</span></span></button>)}
            {all.length > hits.length && <button type="submit" onClick={() => setAt(-1)} className="mt-1 w-full rounded-2xl p-3 text-left text-[15px] font-semibold hover:bg-mist">{s(["See all {n} results", "সব {n}টা ফল দেখুন"], { n: all.length })}</button>}</>
            : <p className="p-4 text-[15.5px] text-muted">{s(["Nothing for “{q}”. Try a shorter word.", "“{q}” দিয়ে কিছু নেই। ছোট শব্দ দিয়ে দেখুন।"], { q })}</p>}
      </div>}
    </form>
  );
}
