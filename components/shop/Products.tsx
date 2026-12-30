"use client";
import { X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { courses } from "@/lib/courses";
import { money, type B } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { search } from "@/lib/search";
import { products, type Product, type Shop } from "@/lib/shops";
import { kind, kinds, type Kind } from "@/lib/site";
import { asShop, useStore } from "@/lib/store";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { Card } from "./Card";
type Q = { q?: string; max?: number; sort?: string };
const caps = [200, 500, 1000, 2000], sorts: [string, B][] = [["", ["In shop order", "দোকান ধরে"]], ["low", ["Cheapest first", "কম দাম আগে"]], ["high", ["Dearest first", "বেশি দাম আগে"]]];
function List({ k, q = "", max = 0, sort = "", change }: Q & { k?: Kind; change?: (p: Record<string, string>) => void }) {
  const { lang, s } = useLang(), mine = useStore((x) => x.mine), own = mine ? asShop(mine) : null, here = k ? kind(k)! : null;
  let all: { s: Shop; p: Product }[] = q ? search(q, own).flatMap((h) => (h.type === "product" ? [{ s: h.s, p: h.p }] : h.type === "shop" ? [] : [])) : [...products, ...(own ? own.products.map((p) => ({ s: own, p })) : [])];
  all = all.filter((x) => (!k || x.s.kind === k) && (!max || x.p.price <= max)); if (sort) all = [...all].sort((a, b) => (sort === "low" ? a.p.price - b.p.price : b.p.price - a.p.price));
  return (
    <>
      <div className="wrap pb-2 pt-9 lg:pt-14"><Title as="h1" size="title-xl" bold={here ? s(here.name) : s(["Everything", "সবকিছু"])} thin={here ? undefined : s(["sold on campus", "যা ক্যাম্পাসে বিক্রি হয়"])} />{here && <p className="mt-2 text-[18px] text-muted">{s(here.line)}</p>}</div>
      <div className="wrap"><nav aria-label={s(["Sections", "বিভাগ"])} className="noscroll -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1"><A href="/products" className="chip" aria-current={!k ? "page" : undefined}>{s(["Everything", "সবকিছু"])}</A>{kinds.map((x) => <A key={x.id} href={`/products/${x.id}`} className="chip !pl-2" aria-current={k === x.id ? "page" : undefined}><img src={photo(x.pic)} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-full bg-white object-contain p-0.5" />{s(x.name)}</A>)}</nav>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line pb-4"><p className="mr-auto flex min-h-11 items-center gap-3 text-[16px] text-muted" role="status">{s(all.length === 1 ? ["1 product", "১টা প্রোডাক্ট"] : ["{n} products", "{n}টা প্রোডাক্ট"], { n: all.length })}{q && <button type="button" onClick={() => change?.({ q: "" })} className="chip !min-h-9 !px-3.5">“{q}”<X size={15} aria-label={s(["Remove", "সরান"])} /></button>}</p>
          <label className="flex items-center gap-2.5 text-[15.5px]">{s(["Price", "দাম"])}<select value={max || ""} onChange={(e) => change?.({ max: e.target.value })} className="field !min-h-11 !w-auto !rounded-full !text-[15.5px]"><option value="">{s(["Any", "যেকোনো"])}</option>{caps.map((x) => <option key={x} value={x}>{s(["Up to {m}", "{m} পর্যন্ত"], { m: money(lang, x) })}</option>)}</select></label>
          <label className="flex items-center gap-2.5 text-[15.5px]">{s(["Order", "সাজান"])}<select value={sort} onChange={(e) => change?.({ sort: e.target.value })} className="field !min-h-11 !w-auto !rounded-full !text-[15.5px]">{sorts.map(([v, n]) => <option key={v} value={v}>{s(n)}</option>)}</select></label></div>
        {all.length ? <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">{all.map((x) => <li key={x.s.slug + x.p.slug}><Card s={x.s} p={x.p} from /></li>)}</ul> : <div className="py-16 text-center"><p className="title-md font-semibold">{s(["Nothing fits that.", "এমন কিছু নেই।"])}</p><p className="mt-2 text-muted">{s(["Take away the price limit or the word, and look again.", "দামের সীমা বা শব্দটা সরিয়ে আবার দেখুন।"])}</p><button type="button" onClick={() => change?.({ q: "", max: "" })} className="btn btn-ink mt-5">{s(["Show everything", "সব দেখান"])}</button></div>}
      </div>
    </>
  );
}
function Live({ k }: { k?: Kind }) {
  const q = useSearchParams(), go = useRouter(), path = usePathname(), change = (p: Record<string, string>) => { const n = new URLSearchParams(q.toString()); for (const [a, v] of Object.entries(p)) if (v) n.set(a, v); else n.delete(a); const x = n.toString(); go.replace(path + (x ? "?" + x : ""), { scroll: false }); };
  return <List k={k} q={(q.get("q") ?? "").slice(0, 60)} max={Math.max(0, Number(q.get("max")) || 0)} sort={q.get("sort") ?? ""} change={change} />;
}
/** All products, or one section of them. The filters live in the address, so a filtered list can be shared. */
export const Products = ({ k }: { k?: Kind }) => <Suspense fallback={<List k={k} />}><Live k={k} /></Suspense>;
/** A course that needs this product, if there is one */
export const courseFor = (list: Record<string, string[]>, id: string) => courses.find((c) => list[c.slug]?.includes(id));
