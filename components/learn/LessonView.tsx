"use client";
import { ArrowLeft, Check, ChevronDown, FileText } from "lucide-react";
import { useState } from "react";
import { base, cx } from "@/lib/base";
import { lesson, lessonHref } from "@/lib/courses";
import { clock, digits } from "@/lib/i18n";
import { toggleDone, useStore } from "@/lib/store";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
import { Helps } from "./CourseViews";
import { Lines } from "./Lines";
import { Player } from "./Player";
import { Frame } from "./Stage";
/** One topic: the animation, how to do it, a worked example, where marks are lost, questions, and the PDF */
export function LessonView({ c: cs, l: ls }: { c: string; l: string }) {
  const { lang, s } = useLang(), { c, l } = lesson(cs, ls)!, i = c.lessons.indexOf(l), next = c.lessons[i + 1], prev = c.lessons[i - 1], id = `${c.slug}/${l.slug}`, done = useStore((x) => x.done), ok = done.includes(id), [jump, setJump] = useState({ t: 0, n: 0 }), [now, setNow] = useState(-1), n = c.lessons.filter((x) => done.includes(`${c.slug}/${x.slug}`)).length;
  const at = now < 0 ? -1 : l.says.reduce((a, x, k) => (now >= x[0] ? k : a), 0);
  return (
    <>
      <div className="wrap grid gap-x-10 gap-y-8 pt-6 lg:pt-9 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <nav aria-label={s(["Where you are", "আপনি কোথায়"])} className="flex flex-wrap items-center gap-x-2 text-[15px] text-muted"><A href="/courses" className="link">{s(["Courses", "কোর্স"])}</A><span aria-hidden="true">/</span><A href={`/courses/${c.slug}`} className="link">{c.code}</A></nav>
          <Title as="h1" className="mb-5 mt-2" bold={s(l.title)} />
          <Player key={id} c={c} l={l} jump={jump} onTime={setNow} />
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => toggleDone(id)} aria-pressed={ok} className={cx("btn", ok ? "bg-ok text-white" : "btn-line")}><Check size={18} strokeWidth={2.6} />{ok ? s(["Done", "শেষ"]) : s(["Mark as done", "শেষ হয়েছে"])}</button>
            <a href={`${base}/pdf/${l.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn btn-line"><FileText size={18} />{s(["PDF note", "পিডিএফ নোট"])}</a>
            <span className="ml-auto flex gap-2">{prev && <A href={lessonHref(c, prev)} aria-label={s(["Lesson before: {name}", "আগের লেসন: {name}"], { name: s(prev.title) })} className="round round-line !h-[50px] !w-[50px]"><ArrowLeft size={19} /></A>}{next && <A href={lessonHref(c, next)} className="btn btn-ink capsule">{s(["Next lesson", "পরের লেসন"])}</A>}</span>
          </div>
        </div>
        <aside className="xl:sticky xl:top-[100px] xl:self-start" aria-label={s(["Lessons in this course", "এই কোর্সের লেসন"])}><div className="rounded-[24px] p-5" style={{ background: c.tone.bg, color: c.tone.ink }}>
          <p className="text-[15px] font-medium">{c.code}</p><h2 className="text-[20px] leading-tight tracking-[-.025em]">{s(c.name)}</h2>
          <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-current/20" role="img" aria-label={s(["{n} of {m} done", "{m}টার মধ্যে {n}টা শেষ"], { n, m: c.lessons.length })}><i className="block h-full rounded-full bg-current transition-[width] duration-500" style={{ width: `${(n / c.lessons.length) * 100}%` }} /></span>
          <ol className="mt-3">{c.lessons.map((x, k) => { const on = x === l, d = done.includes(`${c.slug}/${x.slug}`); return <li key={x.slug}><A href={lessonHref(c, x)} aria-current={on ? "page" : undefined} className={cx("flex min-h-[50px] items-center gap-3 rounded-2xl px-3 text-[15.5px] font-semibold", !on && "hover:bg-current/10")} style={on ? { background: c.tone.ink, color: c.tone.bg } : undefined}><span className="num grid h-7 w-7 flex-none place-items-center rounded-full border border-current text-[13px]">{d ? <Check size={15} strokeWidth={3} /> : digits(lang, k + 1)}</span><span className="flex-1 leading-tight">{s(x.title)}</span><span className="num text-[13.5px] font-normal">{clock(lang, x.secs)}</span></A></li>; })}</ol>
        </div></aside>
      </div>
      <div id="steps" className="wrap grid gap-x-14 gap-y-12 pt-12 lg:grid-cols-2 lg:pt-16">
        <section><Title size="title-md" bold={s(["How to do it", "কীভাবে করতে হয়"])} /><ol className="mt-3">{l.steps.map((x, k) => <li key={k} className="flex gap-4 border-b border-line py-4 last:border-0"><span className="num w-8 flex-none text-[28px] font-light leading-none tracking-[-.04em]">{digits(lang, k + 1)}</span><p className="text-[17px] leading-relaxed">{s(x)}</p></li>)}</ol></section>
        <section><Title size="title-md" bold={s(["One example, worked out", "একটা উদাহরণ, পুরোটা করা"])} /><div className="ruled mt-5 overflow-hidden rounded-[20px] border border-line pb-[36px] pl-[60px] pr-5 pt-[36px] text-[17px] font-medium leading-[36px]"><p className="font-bold">{s(l.example.ask)}</p><Lines l={l} /><p className="font-bold text-ok"><span className="mr-2">{s(["Answer:", "উত্তর:"])}</span>{s(l.example.answer)}</p></div></section>
        <section><Title size="title-md" bold={s(["Where marks are lost", "কোথায় নম্বর কাটে"])} /><ul className="mt-5 grid gap-2.5">{l.mistakes.map((x, k) => <li key={k} className="rounded-[18px] bg-[#fdeeea] p-5 text-[17px] leading-relaxed">{s(x)}</li>)}</ul></section>
        <section><Title size="title-md" bold={s(["Try it yourself", "নিজে করে দেখুন"])} /><ul className="mt-5 grid gap-2.5">{l.practice.map(([q, a], k) => <li key={k}><details className="group rounded-[18px] bg-mist"><summary className="flex list-none items-center gap-4 p-5 text-[17px] font-semibold leading-snug [&::-webkit-details-marker]:hidden"><span className="flex-1">{s(q)}</span><ChevronDown size={20} className="flex-none transition-transform group-open:rotate-180" /></summary><p className="num px-5 pb-5 text-[17px] leading-relaxed"><b className="text-ok">{s(["Answer:", "উত্তর:"])}</b> {s(a)}</p></details></li>)}</ul></section>
      </div>
      <section className="wrap pt-12 lg:pt-16"><Title size="title-md" bold={s(["The animation in words", "অ্যানিমেশনটা লেখায়"])} /><p className="mt-2 text-[16px] text-muted">{s(["Press a line to jump to that moment.", "যেকোনো লাইনে চাপুন, ভিডিও সেখানে চলে যাবে।"])}</p>
        <ol className="mt-4 grid gap-x-14 md:grid-cols-2">{l.says.map(([a, x], k) => <li key={k} className="border-b border-line"><button type="button" onClick={() => { setJump({ t: a, n: jump.n + 1 }); document.getElementById("main")?.scrollIntoView({ behavior: "smooth" }); }} className={cx("flex w-full gap-4 py-3.5 text-left text-[16.5px] leading-relaxed hover:text-blue", at === k && "font-bold")}><span className="num w-10 flex-none text-muted">{clock(lang, a)}</span><span>{s(x)}</span></button></li>)}</ol></section>
      <Helps slug={c.slug} />
      {next && <section className="wrap pt-14"><A href={lessonHref(c, next)} className="grid items-center overflow-hidden rounded-[28px] sm:grid-cols-[1fr_1.1fr] sm:rounded-[36px]" style={{ background: c.tone.bg, color: c.tone.ink }}><span className="p-7 sm:p-10"><span className="text-[16px] font-medium">{s(["Next lesson", "পরের লেসন"])}</span><b className="title-lg mt-1 block font-semibold leading-[1.08] tracking-[-.04em]">{s(next.title)}</b><span className="mt-3 block max-w-[24em] text-[17px]">{s(next.promise)}</span><span className="btn capsule capsule-white mt-6">{s(["Continue", "চালিয়ে যান"])}</span></span><Frame c={c} l={next} t={next.still} className="w-full" /></A></section>}
    </>
  );
}
