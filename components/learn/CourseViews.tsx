"use client";
import { Check, Download, FileText, Play } from "lucide-react";
import { base, cx } from "@/lib/base";
import { course, courses, lessonHref, lessons, minutes, type Course } from "@/lib/courses";
import { clock } from "@/lib/i18n";
import { usefulFor } from "@/lib/shops";
import { useStore } from "@/lib/store";
import { Card } from "../shop/Card";
import { GlassForm } from "../three/GlassForm";
import type { FormId } from "../three/forms";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { Loop } from "./Stage";
/** Lessons as picture cards; the picture plays under the pointer */
export function LessonGrid({ c, row }: { c: Course; /** all in one row on a large screen */ row?: boolean }) {
  const { lang, s } = useLang(), done = useStore((x) => x.done), n = c.lessons.length;
  return (
    <ul className={cx("grid gap-x-5 gap-y-9 sm:grid-cols-2", row ? (n === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4") : "lg:grid-cols-3")}>
      {c.lessons.map((l) => { const ok = done.includes(`${c.slug}/${l.slug}`); return <li key={l.slug}><A href={lessonHref(c, l)} className="item block"><span className="relative block overflow-hidden rounded-[20px]"><Loop c={c} l={l} when="hover" className="w-full" />{ok && <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white py-1 pl-1.5 pr-3 text-[13.5px] font-semibold text-ok"><Check size={16} strokeWidth={3} />{s(["Done", "শেষ"])}</span>}</span><span className="mt-3.5 flex items-baseline justify-between gap-3"><b className={cx("leading-tight tracking-[-.02em] decoration-[1.5px] underline-offset-4 [.item:hover_&]:underline", row ? "text-[17.5px]" : "text-[19px]")}>{s(l.title)}</b><span className="num flex flex-none items-center gap-1 text-[14px] text-muted"><Play size={12} fill="currentColor" aria-hidden />{clock(lang, l.secs)}</span></span><span className="mt-1.5 block text-[16px] leading-snug text-muted">{s(l.promise)}</span></A></li>; })}
      {!row && n < 6 && <li className={cx("max-sm:hidden", n === 4 && "lg:col-span-2", n % 2 === 0 && "sm:max-lg:hidden")}><a href={`${base}/pdf/${c.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className={cx("tile group relative flex h-full min-h-[210px] overflow-hidden rounded-[20px] p-6", n === 4 ? "items-center" : "items-end")}><span className="relative z-[1] max-w-[13em]"><b className="block text-[21px] leading-tight tracking-[-.02em]">{s(["All {n} topics as PDF", "{n}টা টপিকই পিডিএফে"], { n })}</b><span className="mt-1 block text-[16px] text-muted">{s(["One sheet each, A4", "প্রতিটা এক পাতা, A4"])}</span><span className="btn btn-ink btn-sm mt-4"><FileText size={16} aria-hidden />{s(["Open", "খুলুন"])}</span></span><span aria-hidden="true" className={cx("absolute right-[7%] top-[12%] flex", n === 4 ? "gap-4" : "")}>{c.lessons.slice(0, n === 4 ? 2 : 1).map((l, k) => <img key={l.slug} src={`${base}/still/note-${l.slug}-${lang}.webp`} alt="" width={620} height={877} loading="lazy" className={cx("rounded-[4px] bg-white shadow-[0_14px_34px_-12px_rgba(10,47,107,.5)] transition-transform duration-500 group-hover:-translate-y-2", n === 4 ? "w-[132px] xl:w-[210px]" : "w-[118px] xl:w-[150px]", k ? "rotate-3" : "-rotate-2")} />)}</span></a></li>}
    </ul>
  );
}
/** What helps in a course, from the shops */
export function Helps({ slug }: { slug: string }) {
  const { s } = useLang(), help = usefulFor(slug); if (!help.length) return null;
  return <section className="wrap pt-14 lg:pt-20"><div className="flex flex-wrap items-end justify-between gap-5"><Title size="title-md" bold={s(["Things that help,", "যা কাজে লাগবে,"])} thin={s(["from the shops on campus", "ক্যাম্পাসের দোকান থেকে"])} /><A href="/shops" className="btn btn-line btn-sm">{s(["All shops", "সব দোকান"])}</A></div><ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">{help.map((x) => <li key={x.p.slug}><Card s={x.s} p={x.p} from /></li>)}</ul></section>;
}
export function CoursesPage() {
  const { lang, s } = useLang();
  return (
    <>
      <div className="wrap grid items-end gap-x-12 gap-y-5 pb-2 pt-9 lg:grid-cols-[1.4fr_1fr] lg:pt-14"><Title as="h1" size="title-xl" bold={s(["{n} lessons,", "{n}টা লেসন,"], { n: lessons.length })} thin={s(["four courses, one semester", "চারটা কোর্স, এক সেমিস্টার"])} br /><p className="max-w-[34em] text-[17px] text-muted lg:pb-2">{s(["The usual topics of the first-semester CSE courses. Your batch may have a different set or order, so keep your own course outline beside you.", "CSE-এর প্রথম সেমিস্টারের সাধারণ টপিক। আপনার ব্যাচে কোর্স বা ক্রম আলাদা হতে পারে, তাই নিজের কোর্স আউটলাইন পাশে রাখুন।"])}</p></div>
      {courses.map((c) => <section key={c.slug} id={c.slug} className="wrap pt-10 lg:pt-14"><div className="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-[24px] px-6 py-6 sm:px-8 lg:rounded-[30px]" style={{ background: c.tone.bg, color: c.tone.ink }}><div><p className="text-[16px] font-medium">{c.code}</p><h2 className="title-md mt-0.5">{s(c.name)}</h2><p className="mt-1.5 max-w-[34em] text-[16.5px]">{s(c.line)}</p></div><div className="flex flex-wrap gap-2"><A href={`/courses/${c.slug}`} className={cx("btn capsule", c.tone.bg === "#0b2f6b" && "capsule-white")}>{s(["Open the course", "কোর্স খুলুন"])}</A><a href={`${base}/pdf/${c.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn border-current/45 hover:border-current" style={{ "--rise": "rgb(127 127 127 / .18)" } as React.CSSProperties}><FileText size={17} aria-hidden />PDF</a></div></div><LessonGrid c={c} row /></section>)}
    </>
  );
}
export function CoursePage({ slug }: { slug: string }) {
  const { lang, s } = useLang(), c = course(slug)!, done = useStore((x) => x.done), n = c.lessons.filter((l) => done.includes(`${c.slug}/${l.slug}`)).length, go = c.lessons.find((l) => !done.includes(`${c.slug}/${l.slug}`)) ?? c.lessons[0], other = courses[(courses.indexOf(c) + 1) % courses.length], going = n > 0 && n < c.lessons.length;
  return (
    <>
      <section className="sky-soft -mt-px"><div className="wrap grid items-center gap-x-10 py-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:py-6">
        <div className="max-lg:order-2"><p className="text-[17px] font-medium">{c.code}</p><Title as="h1" size="title-xl" className="mt-1" bold={s(c.name)} /><p className="mt-5 max-w-[36em] text-[17.5px] leading-relaxed text-muted">{s(c.about)}</p>
          <div className="mt-7 flex flex-wrap gap-2.5"><A href={lessonHref(c, go)} className="btn btn-ink capsule">{going ? s(["Continue: {name}", "চালিয়ে যান: {name}"], { name: s(go.title) }) : s(["Start the course", "কোর্স শুরু করুন"])}</A><a href={`${base}/pdf/${c.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn btn-line"><Download size={18} aria-hidden />{s(["All notes in one PDF", "সব নোট এক পিডিএফে"])}</a></div>
          <p className="mt-5 text-[15.5px] text-muted">{s(["{n} lessons, {m} minutes in all, free", "{n}টা লেসন, মোট {m} মিনিট, ফ্রি"], { n: c.lessons.length, m: minutes(c) })}{n > 0 && ". " + s(["You have done {n}.", "আপনি {n}টা শেষ করেছেন।"], { n })}</p></div>
        <div className="relative mx-auto aspect-square w-full max-w-[340px] lg:max-w-[520px]"><GlassForm id={c.slug as FormId} className="absolute inset-0" /></div>
      </div></section>
      <section className="wrap pt-12 lg:pt-16"><Title size="title-lg" className="mb-7" bold={s(["Lessons,", "লেসন,"])} thin={s(["in this order", "এই ক্রমে"])} /><LessonGrid c={c} /></section>
      <Helps slug={slug} />
      <section className="wrap pt-14"><A href={`/courses/${other.slug}`} className="group flex flex-wrap items-center justify-between gap-5 rounded-[28px] px-7 py-8 sm:px-10" style={{ background: other.tone.bg, color: other.tone.ink }}><span><span className="text-[16px] font-medium">{s(["Next course", "পরের কোর্স"])}, {other.code}</span><b className="title-md mt-0.5 block">{s(other.name)}</b></span><span className="btn capsule capsule-white">{s(["Open", "খুলুন"])}</span></A></section>
    </>
  );
}
