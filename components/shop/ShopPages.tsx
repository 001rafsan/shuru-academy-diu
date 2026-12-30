"use client";
import { ArrowRight, Minus, Pencil, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type CSSProperties } from "react";
import { cx } from "@/lib/base";
import { local, money, say } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { shop as sample, shops, useful, type Product, type Shop } from "@/lib/shops";
import { kind, site } from "@/lib/site";
import { add, asShop, MINE, toast, useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { Card, hrefOf } from "./Card";
import { courseFor } from "./Products";
import { ShopIcon } from "./ShopIcon";
const dye = (s: Shop) => ({ "--dye": s.color }) as CSSProperties;
export function ShopsPage() {
  const { s } = useLang(), mine = useStore((x) => x.mine), all = mine ? [...shops, asShop(mine)] : shops;
  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-9 lg:pt-14"><Title as="h1" size="title-xl" bold={s(["{n} shops,", "{n}টা দোকান,"], { n: all.length })} thin={s(["all run by students", "সব ছাত্রছাত্রীদের"])} br /><A href="/sell" className="btn btn-ink capsule">{s(["Open your own", "নিজেরটা খুলুন"])}</A></div>
      <ul className="wrap mt-9 grid gap-5 md:grid-cols-2 lg:gap-6">{all.map((x) => <li key={x.slug}><A href={`/shops/${x.slug}`} className="item group tile block h-full overflow-hidden rounded-[26px]"><div className="awning" style={dye(x)} /><span className="block p-6 pt-5 lg:p-8 lg:pt-6"><span className="flex items-center gap-4"><ShopIcon s={x} size={54} /><span className="min-w-0 flex-1"><b className="block text-[24px] leading-tight tracking-[-.03em]">{s(x.name)}</b><span className="block text-[16px] text-muted">{s(x.line)}</span></span><span className="go"><ArrowRight size={19} aria-hidden /></span></span>
        <span className="mt-6 grid grid-cols-4 gap-3">{x.products.slice(0, 4).map((p) => <span key={p.slug} className="text-center"><img src={photo(p.photo)} alt="" width={200} height={200} loading="lazy" className="pic aspect-square w-full object-contain" /></span>)}</span></span></A></li>)}</ul>
    </>
  );
}
/** A shop under its own cloth, with everything it sells */
export function ShopView({ s: x }: { s: Shop }) {
  const { s } = useLang(), own = x.slug === MINE;
  return (
    <>
      <div className="awning -mt-px" style={dye(x)} />
      <div className="wrap grid items-end gap-x-14 gap-y-6 pb-3 pt-8 lg:grid-cols-[1.25fr_1fr] lg:pt-12"><div className="flex items-center gap-5"><ShopIcon s={x} size={84} className="max-sm:!h-16 max-sm:!w-16" /><div><h1 className="title-xl">{s(x.name)}</h1><p className="mt-1.5 text-[18px] text-muted">{s(x.line)}</p></div></div>
        <div className="lg:pb-1.5"><p className="max-w-[36em] text-[17px]">{s(x.about)}</p>{own && <A href="/sell" className="btn btn-line btn-sm mt-4"><Pencil size={16} aria-hidden />{s(["Change my shop", "আমার দোকান বদলান"])}</A>}</div></div>
      <div className="wrap">{x.products.length ? <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 border-t border-line pt-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">{x.products.map((p) => <li key={p.slug}><Card s={x} p={p} /></li>)}</ul> : <p className="mt-6 rounded-[22px] bg-mist p-8 text-[17px]">{s(["Nothing on the counter yet. Add your first product.", "দোকানে এখনো কিছু নেই। প্রথম প্রোডাক্টটা তুলুন।"])}</p>}</div>
      <section className="wrap pt-14 lg:pt-20"><Title size="title-md" bold={s(["Other shops,", "অন্য দোকান,"])} thin={s(["a few steps away", "কয়েক পা দূরেই"])} /><ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">{shops.filter((y) => y.slug !== x.slug).slice(0, 4).map((y) => <li key={y.slug}><A href={`/shops/${y.slug}`} className="flex h-full items-center gap-3 rounded-[20px] bg-mist p-3 transition-colors hover:bg-wash"><ShopIcon s={y} size={46} /><span className="min-w-0 leading-tight"><b className="block text-[16.5px]">{s(y.name)}</b><span className="text-[14.5px] text-muted">{s(kind(y.kind)!.name)}</span></span></A></li>)}</ul></section>
    </>
  );
}
export function ProductView({ s: x, p }: { s: Shop; p: Product }) {
  const { lang, s } = useLang(), go = useRouter(), [pick, setPick] = useState(0), [qty, setQty] = useState(1), name = s(p.name), id = `${x.slug}/${p.slug}`, c = courseFor(useful, id), rest = x.products.filter((y) => y !== p).slice(0, 4), choice = p.pick ? say("en", p.pick.of[pick]) : undefined;
  const put = () => { add({ shop: x.slug, product: p.slug, ...(choice ? { pick: choice } : {}), qty }); toast(s(["{name} is in the cart", "{name} কার্টে রাখা হলো"], { name })); };
  return (
    <>
      <div className="wrap grid gap-x-14 gap-y-8 pt-6 lg:grid-cols-[1.1fr_1fr] lg:pt-9">
        <div className="tile grid place-items-center rounded-[28px] lg:rounded-[40px]"><img src={photo(p.photo)} alt={name} width={640} height={640} className="aspect-square w-full max-w-[620px] object-contain p-[9%]" /></div>
        <div className="flex flex-col justify-center"><A href={`/shops/${x.slug}`} className="flex items-center gap-3 self-start rounded-full pr-4 text-[16px] font-semibold hover:bg-mist"><ShopIcon s={x} size={40} />{s(x.name)}</A>
          <h1 className="title-lg mt-4">{name}</h1><p className="num mt-4 flex items-baseline gap-3"><b className="text-[30px] font-semibold tracking-[-.03em] text-sale">{money(lang, p.price)}</b>{p.was && <s className="text-[19px] text-muted">{money(lang, p.was)}</s>}</p><p className="mt-4 max-w-[34em] text-[17.5px] leading-relaxed text-muted">{s(p.about)}</p>
          {p.pick && <fieldset className="mt-6"><legend className="mb-2 text-[15.5px] font-semibold">{s(p.pick.name)}</legend><div className="flex flex-wrap gap-2">{p.pick.of.map((o, i) => <button key={i} type="button" className="chip num min-w-[54px] justify-center" aria-pressed={i === pick} onClick={() => setPick(i)}>{s(o)}</button>)}</div></fieldset>}
          <div className="mt-7 flex flex-wrap items-center gap-2.5"><Step n={qty} set={setQty} /><button type="button" onClick={put} className="btn btn-ink capsule flex-1 sm:flex-none">{s(["Add to cart", "কার্টে রাখুন"])}</button><button type="button" onClick={() => { put(); go.push(local(lang, "/cart")); }} className="btn btn-line max-sm:flex-1">{s(["Buy now", "এখনই কিনুন"])}</button>
            {site.whatsapp && <a className="btn btn-line" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(name)}`} target="_blank" rel="noreferrer">{s(["Ask on WhatsApp", "হোয়াটসঅ্যাপে জিজ্ঞেস করুন"])}</a>}</div>
          <p className="mt-5 text-[15.5px] text-muted">{s(["You meet the seller on campus, look at it, and pay then.", "ক্যাম্পাসে বিক্রেতার সাথে দেখা করুন, জিনিসটা দেখুন, তারপর টাকা দিন।"])}</p>
          {c && <A href={`/courses/${c.slug}`} className="group mt-6 flex items-center gap-4 rounded-[20px] p-4" style={{ background: c.tone.bg, color: c.tone.ink }}><span className="flex-1 leading-snug"><b className="block">{s(["Handy for {code}", "{code}-এ কাজে লাগে"], { code: c.code })}</b><span className="text-[15px]">{s(["{name}, a free course", "{name}, ফ্রি কোর্স"], { name: s(c.name) })}</span></span><span className="go !bg-white !text-ink"><ArrowRight size={18} aria-hidden /></span></A>}</div>
      </div>
      {rest.length > 0 && <section className="wrap pt-14 lg:pt-20"><div className="flex flex-wrap items-end justify-between gap-5"><Title size="title-md" bold={s(["More from", "আরও আছে"])} thin={s(x.name)} /><A href={`/shops/${x.slug}`} className="btn btn-line btn-sm">{s(["Visit the shop", "দোকানে যান"])}</A></div><ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">{rest.map((y) => <li key={y.slug}><Card s={x} p={y} /></li>)}</ul></section>}
    </>
  );
}
export function Step({ n, set, small }: { n: number; set: (n: number) => void; small?: boolean }) { const { lang, s } = useLang(), z = small ? "!h-10 !w-10" : "!h-[48px] !w-[48px]"; return <span className="inline-flex items-center rounded-full border border-[#b4c1d1]"><button type="button" className={cx("round", z)} disabled={n <= 1} onClick={() => set(n - 1)} aria-label={s(["One less", "একটা কম"])}><Minus size={17} /></button><b className="num min-w-7 text-center text-[17px]" aria-live="polite">{say(lang, String(n)).replace(/\d/g, (d) => (lang === "bn" ? "০১২৩৪৫৬৭৮৯"[+d] : d))}</b><button type="button" className={cx("round", z)} disabled={n >= 20} onClick={() => set(n + 1)} aria-label={s(["One more", "আরেকটা"])}><Plus size={17} /></button></span>; }
export const ShopPage = ({ slug }: { slug: string }) => <ShopView s={sample(slug)!} />;
export const ProductPage = ({ shop, product }: { shop: string; product: string }) => { const x = sample(shop)!; return <ProductView s={x} p={x.products.find((p) => p.slug === product)!} />; };
function Own() {
  const { s } = useLang(), mine = useStore((x) => x.mine), ready = useStore((x) => x.ready), id = useSearchParams().get("p"), x = mine ? asShop(mine) : null, p = x?.products.find((y) => y.slug === id);
  if (!ready) return <div className="min-h-[60svh]" />;
  if (!x) return <div className="wrap py-20 text-center"><Title as="h1" bold={s(["You have no shop yet.", "আপনার এখনো দোকান নেই।"])} /><p className="mx-auto mt-3 max-w-[30em] text-[17px] text-muted">{s(["It takes a name, a colour and one product.", "একটা নাম, একটা রং আর একটা প্রোডাক্ট হলেই হয়।"])}</p><A href="/sell" className="btn btn-ink capsule mt-6">{s(["Open my shop", "আমার দোকান খুলুন"])}</A></div>;
  return p ? <ProductView key={p.slug} s={x} p={p} /> : <ShopView s={x} />;
}
export const MinePage = () => <Suspense fallback={<div className="min-h-[60svh]" />}><Own /></Suspense>;
export { hrefOf };
