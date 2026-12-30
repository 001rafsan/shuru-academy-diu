"use client";
import { ArrowRight, FileText } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { base, cx } from "@/lib/base";
import { courses, lessonHref } from "@/lib/courses";
import { clock } from "@/lib/i18n";
import { GlassForm } from "../three/GlassForm";
import type { FormId } from "../three/forms";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
const spots = ["left-[0%] top-[11%]", "right-[0%] top-[24%]", "left-[2%] bottom-[20%]", "right-[3%] bottom-[9%]"];
/** Pick a course on the left; its glass object and its lessons come up on the right. */
export function Courses() {
  const { lang, s } = useLang(), [i, setI] = useState(0), c = courses[i], tags = c.lessons.slice(0, 4);
  return (
    <section id="courses" className="wrap grid gap-x-12 gap-y-6 py-14 lg:grid-cols-[minmax(0,28rem)_1fr] lg:items-center lg:py-20">
      <div className="min-w-0"><Title bold={s(["Four courses,", "চারটা কোর্স,"])} thin={s(["all of them free", "সবগুলোই ফ্রি"])} br />
        <ul className="mt-6 border-t border-line">{courses.map((x, k) => <li key={x.slug} className="border-b border-line"><button type="button" aria-expanded={k === i} onClick={() => setI(k)} className={cx("flex min-h-[62px] w-full items-center justify-between gap-4 py-2 text-left text-[18px] font-semibold leading-tight tracking-[-.02em] transition-colors", k === i ? "text-ink" : "text-muted hover:text-ink")}><span className="flex items-center gap-3"><i className="h-3.5 w-3.5 flex-none rounded-full ring-1 ring-ink/10" style={{ background: x.tone.bg }} />{s(x.name)}</span><span className="flex-none text-[14.5px] font-normal">{x.code}</span></button>
          <div className="fold" data-open={k === i}><div><p className="text-[16px] text-muted">{s(x.line)}</p><ul className="mt-2 lg:hidden">{x.lessons.map((l) => <li key={l.slug}><A href={lessonHref(x, l)} className="flex min-h-11 items-center justify-between gap-4 text-[16px] font-medium">{s(l.title)}<span className="num text-[14px] text-muted">{clock(lang, l.secs)}</span></A></li>)}</ul><div className="flex flex-wrap gap-2 pb-5 pt-3.5"><A href={`/courses/${x.slug}`} className="btn btn-ink capsule">{s(["Open the course", "কোর্স খুলুন"])}</A><a href={`${base}/pdf/${x.slug}-${lang}.pdf`} target="_blank" rel="noreferrer" className="btn btn-line"><FileText size={17} aria-hidden />{s(["Notes, PDF", "নোট, পিডিএফ"])}</a></div></div></div></li>)}</ul>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-[min(700px,84svh)] max-lg:order-first max-lg:max-w-[440px]"><Rings /><GlassForm id={c.slug as FormId} className="absolute inset-[7%]" />
        <ul key={c.slug} className="max-lg:hidden">{tags.map((l, k) => <li key={l.slug} className={cx("rise absolute z-[2]", spots[k])} style={{ "--i": k * 3 + 4 } as CSSProperties}><A href={lessonHref(c, l)} className="group flex items-center gap-3 rounded-[16px] bg-white/90 py-2 pl-4 pr-2 shadow-[0_14px_34px_-16px_rgba(10,47,107,.5),0_0_0_1px_rgba(12,23,48,.06)]"><span className="leading-tight"><span className="block font-semibold">{s(l.title)}</span><span className="num text-[14px] text-muted">{s(["Animation, {t}", "অ্যানিমেশন, {t}"], { t: clock("en", l.secs) })}</span></span><span className="go !h-9 !w-9"><ArrowRight size={16} aria-hidden /></span></A></li>)}</ul></div>
    </section>
  );
}
/** Thin rings around the object, with warm light behind it */
const Rings = () => <svg viewBox="0 0 700 700" aria-hidden="true" className="absolute inset-0 h-full w-full"><defs><radialGradient id="glow"><stop offset="0" stopColor="#ffe48a" stopOpacity=".6" /><stop offset=".5" stopColor="#cfe6fc" stopOpacity=".6" /><stop offset="1" stopColor="#e9f3fd" stopOpacity="0" /></radialGradient></defs><circle cx="350" cy="350" r="332" fill="url(#glow)" />{[214, 282, 348].map((r) => <circle key={r} cx="350" cy="350" r={r} fill="none" stroke="#c3d2e2" />)}</svg>;
