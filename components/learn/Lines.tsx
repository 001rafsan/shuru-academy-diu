"use client";
import type { Lesson } from "@/lib/courses";
import { useLang } from "../ui/Lang";
/** The lines of a worked example. Lines with | in them become the columns of a small table. */
export function Lines({ l }: { l: Lesson }) {
  const { s } = useLang();
  return <>{l.example.lines.map((x, k) => { const t = s(x), cells = t.split("|"); return cells.length > 2 ? <p key={k} className="num flex">{cells.map((c, i) => <span key={i} className="w-[84px] whitespace-pre-wrap [word-spacing:.5em]">{c.trim()}</span>)}</p> : <p key={k} className="num whitespace-pre-wrap">{t}</p>; })}</>;
}
