"use client";
import { Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { base, cx } from "@/lib/base";
import type { Course, Lesson } from "@/lib/courses";
import { clock } from "@/lib/i18n";
import { useLang } from "../ui/Lang";
import { Frame } from "./Stage";
const speeds = [0.75, 1, 1.25, 1.5];
/** Plays a lesson: the drawn animation, or the teacher's own recording when `lesson.video` is set. `jump` moves it to a second from outside. */
export function Player({ c, l, jump, onTime }: { c: Course; l: Lesson; jump?: { t: number; n: number }; onTime?: (t: number) => void }) {
  const { lang, s } = useLang(), [t, setT] = useState(l.still), [on, setOn] = useState(false), [fresh, setFresh] = useState(true), [speed, setSpeed] = useState(1), [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null), now = useRef(0), rate = useRef(1), tell = useRef(onTime); tell.current = onTime; rate.current = speed;
  const seek = useCallback((x: number) => { now.current = Math.min(l.secs, Math.max(0, x)); setT(now.current); setFresh(false); tell.current?.(now.current); }, [l]);
  const toggle = useCallback(() => { if (now.current >= l.secs) now.current = 0; setFresh(false); setT(now.current); setOn((v) => !v); }, [l]);
  useEffect(() => {
    if (!on) return; let id = 0, last = 0;
    const step = (ms: number) => { const d = last ? Math.min(0.25, (ms - last) / 1000) : 0; last = ms; now.current = Math.min(l.secs, now.current + d * rate.current); setT(now.current); tell.current?.(now.current); if (now.current >= l.secs) setOn(false); else id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id);
  }, [on, l]);
  useEffect(() => { if (jump?.n) { seek(jump.t); setOn(true); } }, [jump, seek]);
  useEffect(() => { const f = () => setFull(document.fullscreenElement === box.current); document.addEventListener("fullscreenchange", f); return () => document.removeEventListener("fullscreenchange", f); }, []);
  const line = l.says.reduce((a, x) => (t >= x[0] ? x : a), l.says[0]), v = { "--v": `${(t / l.secs) * 100}%`, "--c1": c.tone.bg === "#0b2f6b" ? "#ffcb2e" : "#fff", "--c2": "rgb(255 255 255 / .28)" } as CSSProperties;
  if (l.video) return <video className="aspect-video w-full rounded-[24px] bg-ink" controls preload="metadata" src={/^https?:/.test(l.video) ? l.video : base + l.video} />;
  return (
    <div ref={box} className={cx("overflow-hidden bg-ink text-white", full ? "flex h-full flex-col justify-center" : "rounded-[20px] sm:rounded-[28px]")} role="group" aria-label={s(l.title)}
      onKeyDown={(e) => { if ((e.target as HTMLElement).tagName === "INPUT") return; if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") { e.preventDefault(); toggle(); } if (e.key === "ArrowRight") seek(now.current + 3); if (e.key === "ArrowLeft") seek(now.current - 3); }}>
      <div className="relative cursor-pointer" onClick={toggle}>
        <Frame c={c} l={l} t={t} className={cx("w-full", full && "max-h-[calc(100vh-150px)]")} />
        {fresh && !on && <span className="absolute inset-0 grid place-items-center bg-black/25"><button type="button" onClick={(e) => { e.stopPropagation(); now.current = 0; toggle(); }} className="btn btn-sun min-h-[60px] px-8 text-[17px] shadow-[0_10px_40px_-8px_rgb(0_0_0/.5)]"><Play size={20} fill="currentColor" />{s(["Play, {n} seconds", "চালান, {n} সেকেন্ড"], { n: l.secs })}</button></span>}
      </div>
      <p className="flex min-h-[74px] items-center px-5 pt-3 text-[16px] font-medium leading-snug sm:min-h-[66px] sm:px-7 sm:text-[19px]">{s(fresh ? l.promise : line[1])}</p>
      <div className="flex items-center gap-2 px-3 pb-3 sm:gap-3 sm:px-5 sm:pb-4">
        <button type="button" onClick={toggle} aria-label={on ? s(["Pause", "থামান"]) : s(["Play", "চালান"])} className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white text-ink transition-colors hover:bg-sun">{on ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" className="ml-0.5" />}</button>
        <button type="button" onClick={() => { seek(0); setOn(true); }} aria-label={s(["From the start", "শুরু থেকে"])} className="grid h-11 w-11 flex-none place-items-center rounded-full transition-colors hover:bg-white/15"><RotateCcw size={19} /></button>
        <input type="range" min={0} max={l.secs} step={0.1} value={fresh ? 0 : t} onChange={(e) => seek(+e.target.value)} aria-label={s(["Position in the lesson", "লেসনের কোথায়"])} aria-valuetext={clock(lang, t)} style={{ ...v, ...(fresh ? { "--v": "0%" } : {}) } as CSSProperties} />
        <span className="num flex-none whitespace-nowrap text-[13px] text-white/80 sm:text-[14px]">{clock(lang, fresh ? 0 : t)} / {clock(lang, l.secs)}</span>
        <button type="button" onClick={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])} aria-label={s(["Speed", "গতি"])} className="num hidden h-11 min-w-[54px] flex-none rounded-full px-2 text-[14px] font-bold transition-colors hover:bg-white/15 sm:block">{speed}×</button>
        <button type="button" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen?.())} aria-label={full ? s(["Leave full screen", "ফুল স্ক্রিন বন্ধ"]) : s(["Full screen", "ফুল স্ক্রিন"])} className="grid h-11 w-11 flex-none place-items-center rounded-full transition-colors hover:bg-white/15">{full ? <Minimize size={19} /> : <Maximize size={19} />}</button>
      </div>
    </div>
  );
}
