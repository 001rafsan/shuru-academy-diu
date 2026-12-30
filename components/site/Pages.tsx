"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import credits from "@/lib/photos.json";
import { local, type B } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { hitName, type Hit } from "@/lib/search";
import { Card } from "../shop/Card";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { HitPic, hitHref, popular, useHitLine, useHits } from "./SearchBox";
function Results() {
  const { lang, s } = useLang(), go = useRouter(), q = (useSearchParams().get("q") ?? "").slice(0, 80), [v, setV] = useState(q), hits = useHits(q), line = useHitLine(), goods = hits.filter((h): h is Extract<Hit, { type: "product" }> => h.type === "product"), rest = hits.filter((h) => h.type !== "product");
  useEffect(() => setV(q), [q]);
  return (
    <div className="wrap pt-9 lg:pt-14"><Title as="h1" bold={q ? s(["“{q}”,", "“{q}”,"], { q }) : s(["Search", "খুঁজুন"])} thin={q ? s(hits.length === 1 ? ["1 result", "১টা ফল"] : ["{n} results", "{n}টা ফল"], { n: hits.length }) : undefined} />
      <form role="search" className="mt-6 flex max-w-[640px] gap-2" onSubmit={(e) => { e.preventDefault(); if (v.trim()) go.push(local(lang, `/search?q=${encodeURIComponent(v.trim())}`)); }}><input className="field !rounded-full !px-6" value={v} onChange={(e) => setV(e.target.value)} aria-label={s(["Search lessons and products", "লেসন আর প্রোডাক্ট খুঁজুন"])} placeholder={s(["Search lessons and products", "লেসন আর প্রোডাক্ট খুঁজুন"])} /><button className="btn btn-ink">{s(["Search", "খুঁজুন"])}</button></form>
      {!hits.length && <div className="mt-6"><p className="text-[17px] text-muted">{q ? s(["Nothing for that. Try one of these.", "এটা দিয়ে কিছু নেই। এগুলো দিয়ে দেখুন।"]) : s(["Try one of these", "এগুলো দিয়ে দেখুন"])}</p><div className="mt-3 flex flex-wrap gap-2">{popular[lang].map((w) => <A key={w} href={`/search?q=${encodeURIComponent(w)}`} className="chip">{w}</A>)}</div></div>}
      {rest.length > 0 && <ul className="mt-8 grid gap-3 md:grid-cols-2">{rest.map((h, i) => <li key={i}><A href={hitHref(h)} className="flex h-full items-center gap-4 rounded-[20px] bg-mist p-4 transition-colors hover:bg-wash"><HitPic h={h} size={56} /><span className="min-w-0"><b className="block text-[17.5px] leading-snug">{hitName(lang, h)}</b><span className="text-[15.5px] text-muted">{line(h)}</span></span></A></li>)}</ul>}
      {goods.length > 0 && <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">{goods.map((h) => <li key={h.s.slug + h.p.slug}><Card s={h.s} p={h.p} from /></li>)}</ul>}</div>
  );
}
export const SearchPage = () => <Suspense fallback={<div className="min-h-[60svh]" />}><Results /></Suspense>;
type Credit = { title: string; by: string; license: string; license_url: string; page: string };
export function CreditsPage() {
  const { s } = useLang(), list = Object.entries(credits as Record<string, Credit>);
  return (
    <div className="wrap pt-9 lg:pt-14"><Title as="h1" bold={s(["Picture credits", "ছবির কৃতজ্ঞতা"])} /><p className="mt-3 max-w-[44em] text-[17px] text-muted">{s(["The product pictures are free pictures from Wikimedia Commons. They were cut out from their background, made smaller, and a few were tidied at the edges. Pictures under a ShareAlike licence stay under that licence. The flower, the glass objects, the stall and the lesson animations were made for this site.", "প্রোডাক্টের ছবিগুলো উইকিমিডিয়া কমন্সের মুক্ত ছবি। ব্যাকগ্রাউন্ড সরানো হয়েছে, ছোট করা হয়েছে, কয়েকটার কিনারা ঠিক করা হয়েছে। ShareAlike লাইসেন্সের ছবি সেই লাইসেন্সেই আছে। ফুল, কাচের জিনিস, দোকান আর লেসনের অ্যানিমেশন এই সাইটের জন্য বানানো।"])}</p>
      <ul className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">{list.map(([k, c]) => <li key={k} className="flex items-center gap-4 border-b border-line py-3"><img src={photo(k)} alt="" width={60} height={60} loading="lazy" className="h-[60px] w-[60px] flex-none object-contain" /><span className="min-w-0 text-[15px] leading-snug"><a href={c.page} target="_blank" rel="noreferrer" className="link break-words font-semibold">{c.title}</a><span className="block break-words text-muted">{c.by}, {c.license_url ? <a href={c.license_url} target="_blank" rel="noreferrer" className="link">{c.license}</a> : c.license}</span></span></li>)}</ul></div>
  );
}
const ways: [string, B][] = [["/courses", ["Free courses", "ফ্রি কোর্স"]], ["/products", ["All products", "সব প্রোডাক্ট"]], ["/shops", ["All shops", "সব দোকান"]]];
export function LostPage() { const { s } = useLang(); return <div className="wrap py-16 text-center lg:py-24"><Title as="h1" size="title-xl" bold={s(["Wrong room.", "ভুল রুম।"])} thin={s(["This page is not here", "এই পাতাটা এখানে নেই"])} br /><div className="mt-7 flex flex-wrap justify-center gap-2.5"><A href="/" className="btn btn-ink capsule">{s(["Home page", "প্রথম পাতা"])}</A>{ways.map(([h, n]) => <A key={h} href={h} className="btn btn-line">{s(n)}</A>)}</div></div>; }
