"use client";
import { Play, Store } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { lessons } from "@/lib/courses";
import type { B } from "@/lib/i18n";
import { products, shops } from "@/lib/shops";
import { Flower } from "../three/Flower";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Finder, type Tab } from "./Finder";
/** Each tab of the panel has its own two words. `gap` is the room for the flower between them, for English and Bangla. */
const words: Record<Tab, { a: B; b: B; gap: [string, string] }> = { learn: { a: ["First", "প্রথম"], b: ["class", "ক্লাস"], gap: ["26vw", "30vw"] }, shop: { a: ["Good", "ভালো"], b: ["finds", "জিনিস"], gap: ["24vw", "31vw"] }, sell: { a: ["First", "প্রথম"], b: ["sale", "বিক্রি"], gap: ["26vw", "30vw"] } };
/** Bangla letters join into each other, so a Bangla word comes in as one piece. */
const Word = ({ text, whole, thin }: { text: string; whole: boolean; thin?: boolean }) => <span key={text} className={thin ? "roller font-light" : "roller"}>{(whole ? [text] : [...text]).map((c, i) => <span key={i} className="roll" style={{ "--i": i } as CSSProperties}>{c}</span>)}</span>;
export function Hero() {
  const { lang, s } = useLang(), [tab, setTab] = useState<Tab>("learn"), w = words[tab], bn = lang === "bn";
  const facts: [string, typeof Play, B, B][] = [["/courses", Play, ["{n} free lessons", "{n}টা ফ্রি লেসন"], ["Four courses, no account", "চারটা কোর্স, অ্যাকাউন্ট ছাড়া"]], ["/shops", Store, ["{m} student shops", "{m}টা ছাত্র-দোকান"], ["{p} products to look through", "দেখার মতো {p}টা প্রোডাক্ট"]]];
  return (
    <section className="relative z-10 isolate -mt-[64px] flex flex-col text-white max-lg:overflow-x-clip lg:-mt-[76px] lg:min-h-[clamp(680px,100svh,1000px)]">
      <div aria-hidden="true" className="sky absolute inset-x-0 -z-20 h-full" />
      <div className="wrap relative flex flex-1 flex-col pt-[84px] lg:pt-[76px]">
        <h1 aria-label={`${s(w.a)} ${s(w.b)}`} style={{ "--gap": w.gap[bn ? 1 : 0] } as CSSProperties} className="hero-words pointer-events-none -z-10 max-lg:relative max-lg:text-center"><span className="lg:text-right"><Word text={s(w.a)} whole={bn} /></span> <span className="lg:text-left"><Word text={s(w.b)} whole={bn} thin /></span></h1>
        <p className="relative z-10 max-lg:mx-auto max-lg:mt-3 max-lg:max-w-[30ch] max-lg:text-center max-lg:text-[17px] lg:absolute lg:left-[clamp(16px,3.4vw,48px)] lg:top-[calc(76px+36svh)] lg:max-w-[19ch] lg:text-[19px] xl:max-w-[23ch] lg:leading-snug">{s(["The first semester of CSE in short animations, free for DIU juniors. Student shops are open all around it.", "DIU-এর জুনিয়রদের জন্য CSE-এর প্রথম সেমিস্টার, ছোট ছোট অ্যানিমেশনে, ফ্রিতে। চারপাশে ছাত্রছাত্রীদের দোকান।"])}</p>
        <Flower className="hero-flower" />
        <ul className="absolute right-[clamp(16px,3.4vw,48px)] top-[calc(76px+34svh)] z-10 grid gap-3 max-lg:hidden">{facts.map(([href, I, a, b], i) => <li key={href} className={i ? "ml-8" : undefined}><A href={href} className="frost flex w-[262px] items-center gap-3.5 rounded-[18px] p-2.5 text-ink transition-transform duration-500 ease-out-soft hover:-translate-y-1"><span className={`grid h-11 w-11 flex-none place-items-center rounded-full ${i ? "bg-sun" : "bg-white"}`}><I size={20} aria-hidden /></span><span className="leading-tight"><span className="block text-[18px] font-semibold tracking-tight">{s(a, { n: lessons.length, m: shops.length })}</span><span className="text-[14px] text-ink/80">{s(b, { p: products.length })}</span></span></A></li>)}</ul>
        <div className="relative z-20 mt-auto pb-5 lg:pb-8"><Finder onTab={setTab} /></div>
      </div>
    </section>
  );
}
