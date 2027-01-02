"use client";
import { ChevronDown, FileText, Home, LayoutGrid, Menu, MonitorPlay, Plus, ShoppingBag, Store, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/lib/base";
import { courses, lessonHref } from "@/lib/courses";
import { clock, digits, local, type B } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { shops } from "@/lib/shops";
import { kinds, site } from "@/lib/site";
import { count, useStore } from "@/lib/store";
import { ShopIcon } from "../shop/ShopIcon";
import { A } from "../ui/A";
import { useLang, usePath } from "../ui/Lang";
import { Logo } from "./Logo";
import { SearchBox } from "./SearchBox";
function LangLink({ className }: { className?: string }) { const { lang } = useLang(), path = usePath(), bn = lang === "bn"; return <Link href={local(bn ? "en" : "bn", path)} hrefLang={bn ? "en" : "bn"} lang={bn ? "en" : "bn"} aria-label={bn ? "Read this page in English" : "এই পাতা বাংলায় পড়ুন"} className={className} scroll={false}>{bn ? "English" : "বাংলা"}</Link>; }
const nav = "relative z-10 inline-flex h-11 items-center gap-1 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold";
type Open = "learn" | "shop" | null;
/** Which link of the menu a page belongs to */
const places = ["/courses", "/products", "/notes", "/shops", "/sell"];
/** The menu is a capsule. Over the first screen only the links stand in one; further down it opens until the whole header fits inside. The search joins it once the large one of the first screen has scrolled away. */
export function Header() {
  const { lang, s } = useLang(), path = usePath(), raw = usePathname(), home = path === "/", n = useStore(count), [open, setOpen] = useState<Open>(null), [sheet, setSheet] = useState(false), [top, setTop] = useState(true), [past, setPast] = useState(false), box = useRef<HTMLElement>(null), menu = useRef<HTMLElement>(null), was = useRef(0), [over, setOver] = useState(-1), [mark, setMark] = useState({ x: 0, w: 0, on: false, slide: false }), clear = home && top && !open, find = !home || past, on = over >= 0 ? over : open ? (open === "learn" ? 0 : 1) : places.findIndex((x) => path.startsWith(x));
  useEffect(() => { const f = () => { setTop(scrollY < 24); setPast(scrollY > innerHeight * 0.6); }; f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, [path]);
  useEffect(() => { setOpen(null); setSheet(false); }, [raw]);
  useEffect(() => { if (!open) return; const y = scrollY, key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); box.current?.querySelector<HTMLElement>(`[data-menu="${open}"]`)?.focus(); } }, far = () => { if (Math.abs(scrollY - y) > 160) setOpen(null); }; addEventListener("keydown", key); addEventListener("scroll", far, { passive: true }); return () => { removeEventListener("keydown", key); removeEventListener("scroll", far); }; }, [open]);
  // The yellow pill lies under the link in use and slides along with the mouse.
  useEffect(() => { const m = menu.current!, put = () => { was.current = m.getBoundingClientRect().left; const el = m.querySelectorAll<HTMLElement>("[data-link]")[on]; setMark((a) => (el?.offsetWidth ? { x: el.offsetLeft, w: el.offsetWidth, on: true, slide: a.on } : { ...a, on: false })); }; put(); const o = new ResizeObserver(put); o.observe(m); return () => o.disconnect(); }, [on, find, lang]);
  // The links make room for the search: they glide to their new place.
  useLayoutEffect(() => { const m = menu.current!, d = was.current - m.getBoundingClientRect().left; if (was.current && Math.abs(d) > 4 && !matchMedia("(prefers-reduced-motion: reduce)").matches) m.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.16, 1, .3, 1)" }); }, [find]);
  const drop = (id: "learn" | "shop", name: B) => <button type="button" data-link data-menu={id} aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)} className={nav}>{s(name)}<ChevronDown size={16} aria-hidden className={cx("transition-transform", open === id && "rotate-180")} /></button>;
  const links: [string, B][] = [["/notes", ["PDF notes", "পিডিএফ নোট"]], ["/shops", ["All shops", "সব দোকান"]], ["/sell", ["Open a shop", "দোকান খুলুন"]]];
  return (
    <>
      {/* The outer box keeps its height, so the page never moves when the header changes. */}
      <header ref={box} className={cx("pointer-events-none sticky top-0 z-40 text-ink lg:h-[76px]", home ? "h-[64px]" : "h-[124px]")}><div className="wrap"><div className="relative">
        <i aria-hidden="true" className="bar" data-off={clear || undefined} />
        <div className="pointer-events-auto relative flex h-[64px] items-center gap-x-1 lg:h-[76px] lg:gap-x-4">
          <A href="/" aria-label={s(["{name}, home page", "{name}, প্রথম পাতা"], { name: lang === "bn" ? site.bn : site.name })} className="mr-auto flex min-h-11 items-center lg:mr-0"><Logo /></A>
          <nav ref={menu} aria-label={s(["Main menu", "প্রধান মেনু"])} data-alone={clear || undefined} onPointerOver={(e) => { const el = (e.target as HTMLElement).closest("[data-link]"); if (el && e.pointerType === "mouse") setOver([...menu.current!.querySelectorAll("[data-link]")].indexOf(el)); }} onPointerLeave={() => setOver(-1)} className={cx("menu hidden items-center rounded-full p-1 lg:flex", find ? "relative max-xl:[&>[data-link]]:px-3" : "absolute left-1/2 -translate-x-1/2")}>
            <i aria-hidden="true" className="absolute left-0 h-11 rounded-full bg-sun" style={{ width: mark.w, transform: `translateX(${mark.x}px)`, opacity: mark.on ? 1 : 0, transition: mark.slide ? "transform .45s var(--ease-out-soft), width .45s var(--ease-out-soft), opacity .2s" : "opacity .2s" }} />
            {drop("learn", ["Free courses", "ফ্রি কোর্স"])}{drop("shop", ["Shop", "কেনাকাটা"])}{links.map(([h, x], i) => <A key={h} href={h} data-link="" aria-current={path === h ? "page" : undefined} className={cx(nav, find && i === 1 && "max-xl:hidden")}>{s(x)}</A>)}
          </nav>
          {find && <SearchBox className="rise hidden min-w-[150px] flex-1 lg:block" />}
          <LangLink className={cx("grid h-11 lg:ml-auto place-items-center rounded-full px-3 text-[15.5px] font-semibold transition-colors", clear ? "hover:bg-white" : "hover:bg-mist")} />
          <span className={cx("flex-none transition-transform duration-500 ease-out-soft max-lg:hidden", !clear && "translate-x-2")}><A href="/cart" aria-label={s(["Cart, {n} items", "কার্ট, {n}টা জিনিস"], { n })} className="btn btn-ink !min-h-11 flex-none !gap-2.5 !pl-[18px] !pr-1.5">{s(["Cart", "কার্ট"])}<span className="num grid h-8 min-w-8 place-items-center rounded-full bg-sun px-1 text-[14px] font-bold text-ink">{n > 0 ? digits(lang, n) : <ShoppingBag size={16} aria-hidden />}</span></A></span>
          <button type="button" onClick={() => setSheet(true)} aria-label={s(["Menu", "মেনু"])} className="grid h-11 w-11 place-items-center rounded-full lg:hidden"><Menu size={24} /></button>
        </div>
        {find && <div className="pointer-events-auto relative pb-3 lg:hidden"><SearchBox /></div>}
        {open && <div className="pop pointer-events-auto absolute -inset-x-4 top-[calc(100%+4px)] max-h-[calc(100svh-96px)] overflow-y-auto rounded-[30px] bg-white shadow-[0_40px_70px_-30px_rgba(10,47,107,.6),0_0_0_1px_rgba(12,23,48,.06)] max-lg:hidden" data-lenis-prevent><div className="p-6">
          {open === "learn" ? <ul className="grid grid-cols-4 gap-4">{courses.map((c) => <li key={c.slug} className="rounded-[22px] p-5" style={{ background: c.tone.bg, color: c.tone.ink }}><A href={`/courses/${c.slug}`} className="group block"><span className="text-[14.5px] font-medium opacity-85">{c.code}</span><b className="mt-0.5 block min-h-[2.5em] text-[18px] leading-tight tracking-[-.02em] underline-offset-4 group-hover:underline">{s(c.name)}</b></A><ul className="mt-3 border-t border-current/20 pt-2">{c.lessons.map((l) => <li key={l.slug}><A href={lessonHref(c, l)} className="flex items-baseline justify-between gap-3 py-[7px] text-[15px] font-medium underline-offset-4 hover:underline"><span>{s(l.title)}</span><span className="num text-[13.5px] opacity-75">{clock(lang, l.secs)}</span></A></li>)}</ul></li>)}</ul>
            : <div className="grid grid-cols-[1.35fr_1fr] gap-10"><ul className="grid grid-cols-2 gap-x-4 gap-y-1">{kinds.map((k) => <li key={k.id}><A href={`/products/${k.id}`} className="flex items-center gap-4 rounded-2xl p-2 hover:bg-mist"><img src={photo(k.pic)} alt="" width={66} height={66} className="tile h-[66px] w-[66px] rounded-[16px] object-contain p-1.5" /><span className="leading-snug"><b className="block text-[16.5px]">{s(k.name)}</b><span className="text-[14.5px] text-muted">{s(k.line)}</span></span></A></li>)}</ul>
              <div className="border-l border-line pl-10"><p className="mb-3 text-[15px] font-semibold text-muted">{s(["Shops on campus", "ক্যাম্পাসের দোকান"])}</p><ul className="grid grid-cols-2 gap-x-3 gap-y-1">{shops.map((x) => <li key={x.slug}><A href={`/shops/${x.slug}`} className="flex items-center gap-3 rounded-2xl p-2 text-[15.5px] font-semibold hover:bg-mist"><ShopIcon s={x} size={38} />{s(x.name)}</A></li>)}</ul><A href="/products" className="btn btn-ink capsule mt-5">{s(["All products", "সব প্রোডাক্ট"])}</A></div></div>}
        </div></div>}
      </div></div></header>
      {open && <button type="button" aria-label={s(["Close the menu", "মেনু বন্ধ করুন"])} tabIndex={-1} className="fixed inset-0 z-30 bg-ink/40 max-lg:hidden" onClick={() => setOpen(null)} />}
      <nav aria-label={s(["Quick menu", "ছোট মেনু"])} className="noprint fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-[440px] grid-cols-5 rounded-[26px] bg-ink p-1.5 text-[12px] font-medium text-white shadow-[0_18px_40px_-12px_rgba(12,23,48,.6)] lg:hidden">
        {([["/", ["Home", "হোম"], Home], ["/courses", ["Courses", "কোর্স"], MonitorPlay], ["/products", ["Shop", "কেনাকাটা"], LayoutGrid], ["/sell", ["Sell", "বিক্রি"], Store], ["/cart", ["Cart", "কার্ট"], ShoppingBag]] as [string, B, typeof Home][]).map(([h, x, I]) => { const on = h === "/" ? home : path.startsWith(h); return <A key={h} href={h} aria-current={on ? "page" : undefined} className={cx("relative flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-[21px] transition-colors", on ? "bg-white text-ink" : "text-white/85")}><I size={20} aria-hidden />{s(x)}{h === "/cart" && n > 0 && <span className="num absolute right-3 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-sun px-1 text-[11px] font-bold text-ink">{digits(lang, n)}</span>}</A>; })}
      </nav>
      {sheet && <Sheet close={() => setSheet(false)} />}
    </>
  );
}
function Sheet({ close }: { close: () => void }) {
  const { s } = useLang(), ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current!; d.showModal(); dispatchEvent(new Event("scroll-lock")); return () => { dispatchEvent(new Event("scroll-free")); }; }, []);
  return (
    <dialog ref={ref} aria-label={s(["Menu", "মেনু"])} onClose={close} onClick={(e) => { if (e.target === ref.current || (e.target as HTMLElement).closest("a")) close(); }} data-lenis-prevent className="sheet m-0 ml-auto h-dvh max-h-none w-[min(92vw,420px)] max-w-none overflow-y-auto bg-white text-ink backdrop:bg-ink/50">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-5 py-3"><Logo /><button type="button" onClick={close} aria-label={s(["Close", "বন্ধ করুন"])} className="round -mr-2"><X size={22} /></button></div>
      <div className="px-5 pb-10"><h2 className="mb-3 mt-2 text-[17px]">{s(["Free courses", "ফ্রি কোর্স"])}</h2><ul className="grid grid-cols-2 gap-2">{courses.map((c) => <li key={c.slug}><A href={`/courses/${c.slug}`} className="flex h-full min-h-[104px] flex-col justify-between rounded-[18px] p-3.5" style={{ background: c.tone.bg, color: c.tone.ink }}><span className="text-[14px]">{c.code}</span><b className="text-[15.5px] leading-tight">{s(c.name)}</b></A></li>)}</ul>
        <h2 className="mb-1 mt-7 text-[17px]">{s(["Shop", "কেনাকাটা"])}</h2><ul className="grid grid-cols-2 gap-x-4">{kinds.map((k) => <li key={k.id}><A href={`/products/${k.id}`} className="flex min-h-[52px] items-center gap-3 border-b border-line text-[16px] font-medium"><img src={photo(k.pic)} alt="" width={34} height={34} className="h-[34px] w-[34px] object-contain" />{s(k.name)}</A></li>)}</ul>
        <div className="mt-6 grid gap-2.5"><A href="/shops" className="btn btn-line"><Store size={18} />{s(["All shops", "সব দোকান"])}</A><A href="/notes" className="btn btn-line"><FileText size={18} />{s(["PDF notes", "পিডিএফ নোট"])}</A><A href="/sell" className="btn bg-sun text-ink"><Plus size={18} />{s(["Open a shop", "দোকান খুলুন"])}</A></div></div>
    </dialog>
  );
}
