"use client";
import { Play } from "lucide-react";
import { useState } from "react";
import { base } from "@/lib/base";
import { lesson, lessonHref, lessons, type Course, type Lesson } from "@/lib/courses";
import { clock, digits } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { products, shops } from "@/lib/shops";
import { Loop } from "../learn/Stage";
import { SearchBox } from "../site/SearchBox";
import { Desk } from "../three/Desk";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Finder } from "./Finder";
const card = "absolute z-10 flex items-center gap-3 rounded-[16px] bg-white/92 p-2.5 pr-4 shadow-[0_18px_38px_-18px_rgba(10,47,107,.6),0_0_0_1px_rgba(12,23,48,.05)] transition-transform duration-500 ease-out-soft hover:-translate-y-1 max-sm:scale-[.84]";
/** What is on the display of the laptop: the lesson, and how far it is. On its own, so that only this is drawn again while it plays. */
function Playing({ c, l }: { c: Course; l: Lesson }) {
  const { lang } = useLang(), [t, setT] = useState(l.still);
  return <><Loop c={c} l={l} from={l.still} className="h-[540px] w-[960px]" onTime={setT} /><div className="flex h-[60px] items-center gap-5 bg-[#060b17] px-6 text-white"><Play size={24} fill="currentColor" /><div className="h-[7px] flex-1 rounded-full bg-white/20"><div className="h-full rounded-full bg-sun" style={{ width: `${(t / l.secs) * 100}%` }} /></div><span className="num text-[22px] font-semibold">{clock(lang, t)}</span></div><i className="absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,.13)_0_24%,transparent_24.2%)]" /></>;
}
/** Words and the search on the left; on the right a laptop that plays a real lesson, next to a daffodil. The panel below chooses the lesson, and the laptop plays what is chosen there. */
export function Hero() {
  const { lang, s } = useLang(), [at, setAt] = useState<[string, string]>(["cse-112", "logic-gates"]), { c, l } = lesson(...at)!, bn = lang === "bn", bloom = <img src={`${base}/still/bloom.webp`} alt="" width={160} height={160} className="inline-block h-[.86em] w-[.86em] max-w-none align-[-.12em]" />;
  return (
    <section className="hero-band relative z-10 rounded-b-[32px] lg:rounded-b-[48px] max-md:has-[[role=dialog]]:z-[75] -mt-[64px] lg:-mt-[76px]">
      <div className="hero-ground relative isolate rounded-b-[32px] text-ink overflow-x-clip lg:rounded-b-[48px]">
        <div className="wrap grid items-center gap-x-8 pt-[76px] pb-[60px] lg:pt-[98px] low:pt-[101px] lg:min-h-[clamp(446px,calc(100svh-152px),760px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:pb-[92px] low:pb-[82px]">
          <div className="relative z-20 max-lg:pt-4 max-lg:text-center">
            <h1 className="hero-title" aria-label={s(["Start your first CSE semester from zero, for free", "CSE-এর প্রথম সেমিস্টার শুরু শূন্য থেকে, একদম ফ্রি"])}><span aria-hidden="true">{bn ? <>CSE-এর প্রথম <br />সেমিস্টার শুরু <span className="thin block">শূন্য {bloom} থেকে, <b className="marker font-semibold">ফ্রি</b></span></> : <>Start your first <br />CSE semester <span className="thin block">from zer{bloom}, for <b className="marker font-semibold">free</b></span></>}</span></h1>
            <p className="mt-4 max-w-[33em] text-[16px] low:mt-3 leading-relaxed text-muted low:leading-normal max-lg:mx-auto">{s(["A short animation for every topic, with the steps and a PDF. Made for DIU juniors, next to the shops that students run.", "প্রতিটা টপিকের ছোট অ্যানিমেশন, সাথে ধাপ আর পিডিএফ। DIU-এর জুনিয়রদের জন্য, পাশেই ছাত্রছাত্রীদের দোকান।"])}</p>
            <SearchBox big className="mt-6 max-w-[500px] low:mt-[18px] text-left max-lg:mx-auto" />
            <p className="mt-4 flex flex-wrap items-center gap-x-7 low:hidden gap-y-1 text-[15px] font-semibold max-lg:justify-center"><A href={lessonHref(c, l)} className="group inline-flex min-h-11 items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-full bg-blue text-white transition-colors group-hover:bg-ink"><Play size={14} fill="currentColor" className="ml-0.5" aria-hidden /></span><span className="link">{s(["Watch a lesson", "একটা লেসন দেখুন"])}</span></A><A href="/sell" className="link inline-flex min-h-11 items-center">{s(["Open your own shop", "নিজের দোকান খুলুন"])}</A></p>
          </div>
          <div className="relative mx-auto h-[340px] w-full max-w-[660px] max-lg:mb-3 max-lg:mt-12 sm:h-[460px] lg:h-[min(clamp(288px,calc(100svh-342px),600px),46vw)]">
            <div className="absolute left-1/2 top-[54%] aspect-square h-[84%] -translate-x-1/2 -translate-y-1/2"><div className="absolute inset-0 rounded-full bg-[linear-gradient(155deg,#0b4fae_4%,#2f86dd_48%,#a5d2f7_100%)]" /><svg viewBox="0 0 100 100" aria-hidden="true" className="absolute -inset-[4.5%]"><circle cx="50" cy="50" r="49.5" fill="none" stroke="#0d5cc6" strokeWidth=".45" strokeDasharray="2.4 1.7" /></svg></div>
            <Desk className="absolute -inset-x-[4%] -bottom-[2%] -top-[18%] max-lg:inset-x-0"><Playing key={l.slug} c={c} l={l} /></Desk>
            <A href="/courses" className={`${card} left-[-1%] top-[13%] max-sm:top-[2%] max-sm:origin-top-left`}><b className="text-[30px] font-semibold leading-none tracking-[-.05em] text-blue">{digits(lang, lessons.length)}</b><span className="text-[13.5px] leading-tight">{s(["free lessons,", "ফ্রি লেসন,"])}<br />{s(["no account", "অ্যাকাউন্ট ছাড়া"])}</span></A>
            <A href="/shops" className={`${card} right-[-2.5%] top-[33%] flex-col !items-start !gap-2 !p-3 max-sm:bottom-[1%] max-sm:right-0 max-sm:top-auto max-sm:origin-bottom-right`}><span className="leading-tight"><b className="block text-[15px]">{s(["{n} student shops", "{n}টা ছাত্র-দোকান"], { n: shops.length })}</b><span className="text-[13px] text-muted">{s(["{n} products", "{n}টা প্রোডাক্ট"], { n: products.length })}</span></span><span className="flex -space-x-2">{["headphones", "calculator", "maroonbag", "cookie"].map((x) => <img key={x} src={photo(x)} alt="" width={36} height={36} className="tile h-9 w-9 rounded-full object-contain p-[3px] ring-2 ring-white" />)}</span></A>
            <A href={lessonHref(c, l)} className={`${card} bottom-[5%] left-[1%] max-sm:bottom-[1%] max-sm:origin-bottom-left`}><span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-sun"><Play size={15} fill="currentColor" className="ml-0.5" aria-hidden /></span><span className="leading-tight"><span className="text-[13px] text-muted">{s(["On the screen", "স্ক্রিনে চলছে"])}</span><b className="block text-[15px]">{s(l.title)}</b></span></A>
          </div>
        </div>
      </div>
      <div className="wrap relative z-20 -mt-9 pb-9 lg:-mt-[56px] lg:pb-12"><Finder start={at} onLesson={(a, b) => setAt([a, b])} /></div>
    </section>
  );
}
