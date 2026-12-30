"use client";
import { ArrowRight, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { base, cx } from "@/lib/base";
import { courses, lesson, lessonHref, lessons } from "@/lib/courses";
import { digits, local } from "@/lib/i18n";
import { moreShops } from "@/lib/shops";
import { kinds, type Kind } from "@/lib/site";
import { photo } from "@/lib/photo";
import { Loop } from "../learn/Stage";
import { ShopIcon } from "../shop/ShopIcon";
import { Stall } from "../three/Stall";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { awnings } from "./Finder";
/** One lesson, playing in the page, with what comes with it */
export function LessonBanner({ c: cs, l: ls, flip }: { c: string; l: string; flip?: boolean }) {
  const { s } = useLang(), { c, l } = lesson(cs, ls)!;
  return (
    <section className="wrap py-9 lg:py-14"><div className={cx("grid items-stretch overflow-hidden rounded-[28px] lg:rounded-[40px]", flip ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.25fr]")} style={{ background: c.tone.bg, color: c.tone.ink }}>
      <div className={cx("flex flex-col justify-center px-6 pb-8 pt-9 sm:px-10 lg:py-12", flip && "lg:order-2 lg:pl-6")}><p className="text-[16px] font-medium">{c.code}, {s(["free lesson", "ফ্রি লেসন"])}</p><Title className="mt-2" bold={s(l.title)} /><p className="mt-3 max-w-[27em] text-[17px] leading-relaxed">{s(l.promise)}</p>
        <ol className="mt-5 grid gap-2.5 max-sm:hidden">{l.steps.slice(0, 3).map((x, i) => <li key={i} className="flex gap-3.5 border-t border-current/25 pt-2.5 text-[16px] leading-snug"><b className="num w-4 flex-none">{digits(s(["en", "bn"]) as "en" | "bn", i + 1)}</b>{s(x)}</li>)}</ol>
        <div className="mt-7"><A href={lessonHref(c, l)} className={cx("btn capsule", c.tone.bg === "#0b2f6b" && "capsule-white")}>{s(["Watch the lesson", "লেসনটা দেখুন"])}</A></div></div>
      <A href={lessonHref(c, l)} aria-label={s(l.title)} tabIndex={-1} className={cx("flex items-center", flip && "lg:order-1")}><Loop c={c} l={l} className="w-full" /></A>
    </div></section>
  );
}
/** Every topic also comes as a sheet of paper */
export function NotesBanner() {
  const { lang, s } = useLang(), fan = ["chain-rule", "logic-gates", "dna-as-data"];
  return (
    <section className="wrap py-9 lg:py-14"><div className="sky-soft grid items-center overflow-hidden rounded-[28px] lg:grid-cols-[1fr_1.1fr] lg:rounded-[40px]">
      <div className="px-6 pt-9 sm:px-10 lg:py-16"><Title bold={s(["Every topic on paper,", "প্রতিটা টপিক কাগজে,"])} thin={s(["to print or keep", "ছাপুন বা রেখে দিন"])} br /><p className="mt-4 max-w-[29em] text-[17px] text-muted">{s(["{n} PDF sheets: what the topic is, how to do it step by step, one worked example, where marks are lost, and questions with answers.", "{n}টা পিডিএফ শিট: টপিকটা কী, ধাপে ধাপে কীভাবে করতে হয়, একটা করা উদাহরণ, কোথায় নম্বর কাটে, আর উত্তরসহ প্রশ্ন।"], { n: lessons.length })}</p>
        <div className="mt-6 flex flex-wrap gap-2">{courses.map((c) => <a key={c.slug} href={`${base}/pdf/${c.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="chip"><Download size={17} aria-hidden />{c.code}</a>)}</div><div className="mt-5"><A href="/notes" className="btn btn-ink capsule">{s(["All the notes", "সব নোট"])}</A></div></div>
      <A href="/notes" tabIndex={-1} aria-hidden="true" className="group relative mx-auto mt-8 block h-[300px] w-full max-w-[560px] overflow-hidden sm:h-[380px] lg:mt-0 lg:h-[470px]">{fan.map((l, i) => <img key={l} src={`${base}/still/note-${l}-${lang}.webp`} alt="" width={620} height={877} loading="lazy" className="absolute left-1/2 top-[9%] w-[52%] rounded-[6px] bg-white shadow-[0_24px_50px_-18px_rgba(10,47,107,.55),0_0_0_1px_rgba(12,23,48,.07)] transition-transform duration-700 ease-out-soft" style={{ transform: `translate(${[-88, -50, -12][i]}%, ${[9, 0, 10][i]}%) rotate(${[-9, 0, 9][i]}deg)`, zIndex: i === 1 ? 2 : 1 }} />)}</A>
    </div></section>
  );
}
/** For students who want to sell: the stall takes the name, the goods and the colour while you choose them */
export function OpenShop() {
  const { lang, s } = useLang(), go = useRouter(), [name, setName] = useState(""), [kind, setKind] = useState<Kind>("handmade"), [color, setColor] = useState(awnings[0][0]);
  const submit = (e: FormEvent) => { e.preventDefault(); go.push(local(lang, "/sell?" + new URLSearchParams({ ...(name.trim() ? { name: name.trim() } : {}), kind, color }))); };
  return (
    <section id="open-shop" className="wrap py-9 lg:py-14"><div className="sky-deep grid overflow-hidden rounded-[28px] text-white lg:min-h-[660px] lg:grid-cols-[1fr_1.2fr] lg:rounded-[40px]">
      <form onSubmit={submit} className="relative z-10 flex flex-col justify-center px-6 pt-10 sm:px-10 lg:py-14 lg:pl-14 lg:pr-0"><Title bold={s(["You make it or sell it?", "নিজে বানান বা বিক্রি করেন?"])} thin={s(["Open a shop here", "এখানে দোকান খুলুন"])} br /><p className="mt-4 max-w-[28em] text-[17px] text-white/85">{s(["You get a page with your shop name. Put your products up yourself, and choose if they also run on the home page.", "নিজের দোকানের নামে একটা পেজ পাবেন। প্রোডাক্ট নিজেই তুলবেন, হোম পেজে দেখাবেন কি না সেটাও আপনি ঠিক করবেন।"])}</p>
        <label className="mt-7 block max-w-[430px] text-[15px] font-medium">{s(["Name of your shop", "দোকানের নাম"])}<input value={name} onChange={(e) => setName(e.target.value)} maxLength={28} placeholder={s(["Write a name, see it on the stall", "নাম লিখুন, দোকানে দেখুন"])} className="field mt-2 text-ink" /></label>
        <fieldset className="mt-5"><legend className="mb-2 text-[15px] font-medium">{s(["What do you sell?", "কী বিক্রি করেন?"])}</legend><div className="flex max-w-[480px] flex-wrap gap-2">{kinds.map((k) => <button key={k.id} type="button" aria-pressed={k.id === kind} onClick={() => setKind(k.id)} className={cx("min-h-10 rounded-full border px-4 text-[15px] font-semibold transition-colors", k.id === kind ? "border-sun bg-sun text-ink" : "border-white/40 hover:border-white hover:bg-white/10")}>{s(k.name)}</button>)}</div></fieldset>
        <fieldset className="mt-5"><legend className="mb-2 text-[15px] font-medium">{s(["Colour of the cloth", "কাপড়ের রং"])}</legend><div className="flex gap-2">{awnings.map(([h, n]) => <button key={h} type="button" aria-pressed={h === color} aria-label={s(n)} title={s(n)} onClick={() => setColor(h)} className={cx("h-11 w-11 rounded-full ring-offset-[3px] ring-offset-[#0c3a80]", h === color ? "ring-2 ring-white" : "ring-1 ring-white/35 hover:ring-white")} style={{ background: h }} />)}</div></fieldset>
        <button className="btn capsule capsule-white mt-7 self-start">{s(["Open my shop", "আমার দোকান খুলুন"])}</button></form>
      <div className="relative h-[380px] sm:h-[480px] lg:h-auto"><Stall name={name.trim() || s(["Your shop", "আপনার দোকান"])} color={color} kind={kind} className="absolute inset-x-0 bottom-0 top-0 lg:-left-[6%]" /></div>
    </div></section>
  );
}
/** The other shops, at the end of the page */
export function MoreShops() {
  const { s } = useLang();
  return (
    <section className="wrap pt-9 lg:pt-14"><div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5"><Title bold={s(["More shops", "আরও দোকান"])} thin={s(["on campus", "ক্যাম্পাসে"])} /><A href="/shops" className="btn btn-ink capsule">{s(["See more stores", "আরও স্টোর দেখুন"])}</A></div>
      <ul className="mt-7 grid gap-4 md:grid-cols-3 lg:gap-5">{moreShops.map((x) => <li key={x.slug}><A href={`/shops/${x.slug}`} className="item group tile block h-full overflow-hidden rounded-[26px] p-6 lg:p-7"><span className="flex items-center gap-3.5"><ShopIcon s={x} size={50} /><span className="min-w-0 flex-1"><b className="block text-[21px] leading-tight tracking-[-.02em]">{s(x.name)}</b><span className="block text-[15px] text-muted">{s(x.line)}</span></span><span className="go"><ArrowRight size={19} aria-hidden /></span></span><span className="mt-6 grid grid-cols-3 gap-2">{x.products.slice(0, 3).map((p) => <img key={p.slug} src={photo(p.photo)} alt="" width={200} height={200} loading="lazy" className="pic aspect-square w-full object-contain" />)}</span></A></li>)}</ul></section>
  );
}
