"use client";
import { Download, Eye } from "lucide-react";
import { base } from "@/lib/base";
import { course, courses, lesson, lessons, type Course, type Lesson } from "@/lib/courses";
import { digits } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Mark } from "../site/Logo";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { Lines } from "./Lines";
import { Frame } from "./Stage";
export function NotesPage() {
  const { lang, s } = useLang();
  return (
    <>
      <div className="wrap grid items-end gap-x-12 gap-y-5 pt-9 lg:grid-cols-[1.4fr_1fr] lg:pt-14"><Title as="h1" size="title-xl" bold={s(["PDF notes,", "পিডিএফ নোট,"])} thin={s(["one sheet for one topic", "এক টপিকে এক শিট"])} br /><p className="max-w-[34em] text-[17px] text-muted lg:pb-2">{s(["Each sheet has the idea, the steps, one worked example, the usual mistakes and questions with answers. Print it on A4, or keep it on your phone.", "প্রতিটা শিটে মূল কথা, ধাপ, একটা করা উদাহরণ, সাধারণ ভুল আর উত্তরসহ প্রশ্ন আছে। A4 কাগজে ছাপুন, বা ফোনে রেখে দিন।"])}</p></div>
      {courses.map((c) => <section key={c.slug} id={c.slug} className="wrap pt-10 lg:pt-14"><div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4"><h2 className="title-md">{c.code} <span className="thin">{s(c.name)}</span></h2><a href={`${base}/pdf/${c.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn btn-line btn-sm"><Download size={17} aria-hidden />{s(["All {n} in one PDF", "{n}টাই এক পিডিএফে"], { n: c.lessons.length })}</a></div>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">{c.lessons.map((l) => <li key={l.slug}><a href={`${base}/pdf/${l.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="item group block"><span className="tile block overflow-hidden rounded-[20px] px-[13%] pt-[12%]"><img src={`${base}/still/note-${l.slug}-${lang}.webp`} alt="" width={620} height={877} loading="lazy" className="pic aspect-[620/700] w-full rounded-t-[4px] bg-white object-cover object-top shadow-[0_10px_30px_-10px_rgba(10,47,107,.45)]" /></span><b className="mt-3 block text-[16.5px] font-semibold leading-snug underline-offset-4 group-hover:underline">{s(l.title)}</b></a><A href={`/notes/${l.slug}`} className="mt-1 inline-flex min-h-9 items-center gap-1.5 text-[15px] text-muted hover:text-ink"><Eye size={16} aria-hidden />{s(["Read it here", "এখানেই পড়ুন"])}</A></li>)}</ul></section>)}
    </>
  );
}
/** One A4 note. The PDFs are printed from this (scripts/pdf.mjs). */
export function Sheet({ c, l }: { c: Course; l: Lesson }) {
  const { lang, s } = useLang(), H = ({ t }: { t: string }) => <h2 className="mb-2 text-[18px] tracking-[-.02em]">{t}</h2>;
  return (
    <article className="sheet-paper bg-white text-[14.5px] leading-[1.5] text-ink">
      <div className="flex items-center justify-between border-b border-ink pb-3 text-[13.5px]"><span className="flex items-center gap-2 font-semibold"><Mark size={20} />{lang === "bn" ? site.bn : site.name}</span><span>{c.code}, {s(c.name)}</span></div>
      <h1 className="mt-6 text-[40px]">{s(l.title)}</h1><p className="mt-2 text-[17px] text-muted">{s(l.promise)}</p>
      <div className="mt-5 grid grid-cols-[1.12fr_1fr] gap-7"><Frame c={c} l={l} t={l.still} className="w-full rounded-[12px]" /><div><H t={s(["The idea", "মূল কথা"])} /><ul className="grid gap-1.5">{l.says.slice(0, 4).map(([, x], k) => <li key={k}>{s(x)}</li>)}</ul></div></div>
      <div className="mt-6"><H t={s(["How to do it", "কীভাবে করতে হয়"])} /><ol className="grid grid-cols-2 gap-x-7">{l.steps.map((x, k) => <li key={k} className="flex gap-3 border-t border-line py-2"><b className="num w-4 flex-none">{digits(lang, k + 1)}</b><span>{s(x)}</span></li>)}</ol></div>
      <div className="mt-5 break-inside-avoid"><H t={s(["One example, worked out", "একটা উদাহরণ, পুরোটা করা"])} /><div className="ruled overflow-hidden rounded-[10px] border border-line pb-[18px] pl-[56px] pr-4 pt-[18px] font-medium" style={{ lineHeight: "27px", backgroundSize: "auto, 100% 27px", backgroundImage: "linear-gradient(90deg, transparent 43px, #f0a9a4 43px, #f0a9a4 44px, transparent 44px), linear-gradient(#0000 26px, #d5e2ee 26px)", backgroundPosition: "0 0, 0 18px" }}><p className="font-bold">{s(l.example.ask)}</p><Lines l={l} /><p className="font-bold text-ok">{s(["Answer:", "উত্তর:"])} {s(l.example.answer)}</p></div></div>
      <div className="mt-5 grid grid-cols-2 gap-7"><div className="break-inside-avoid"><H t={s(["Where marks are lost", "কোথায় নম্বর কাটে"])} /><ul className="grid gap-2">{l.mistakes.map((x, k) => <li key={k} className="rounded-[8px] bg-[#fdeeea] px-3 py-2">{s(x)}</li>)}</ul></div>
        <div className="break-inside-avoid"><H t={s(["Try it yourself", "নিজে করে দেখুন"])} /><ol className="grid gap-1.5">{l.practice.map(([q], k) => <li key={k} className="flex gap-2.5"><b className="num">{digits(lang, k + 1)}</b>{s(q)}</li>)}</ol><p className="mt-3 border-t border-line pt-2 text-[12.5px] text-muted">{s(["Answers:", "উত্তর:"])} {l.practice.map(([, a], k) => `${digits(lang, k + 1)}) ${s(a)}`).join("  ")}</p></div></div>
    </article>
  );
}
export function NotePage({ slug }: { slug: string }) {
  const { lang, s } = useLang(), x = lessons.find((y) => y.l.slug === slug), c = x ? undefined : course(slug), list = x ? [x] : c!.lessons.map((l) => lesson(c!.slug, l.slug)!);
  return (
    <div className="note-page bg-mist pb-14 pt-8"><div className="noprint wrap mb-6 flex max-w-[900px] flex-wrap items-center justify-between gap-3"><A href="/notes" className="link text-[16px]">{s(["All notes", "সব নোট"])}</A><div className="flex flex-wrap gap-2">{x && <A href={`/courses/${x.c.slug}/${x.l.slug}`} className="btn btn-line btn-sm">{s(["Watch the animation", "অ্যানিমেশন দেখুন"])}</A>}<a href={`${base}/pdf/${slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn btn-ink btn-sm"><Download size={17} />{s(["Download the PDF", "পিডিএফ নামান"])}</a></div></div>
      <div className="grid gap-8 overflow-x-auto px-4">{list.map((y) => <Sheet key={y.l.slug} c={y.c} l={y.l} />)}</div></div>
  );
}
