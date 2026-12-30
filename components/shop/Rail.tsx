"use client";
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
export type RailMove = { by: (dir: 1 | -1) => void };
/** A row that moves by itself without an end. It waits under the pointer or while a card has the focus, and can be pulled with a finger or the mouse.
 *  `dir` 1 moves the cards to the left, -1 to the right. `render` is called once for every copy; copies after the first are hidden from screen readers. */
export function Rail({ render, dir = 1, speed = 34, label, move }: { render: (copy: boolean) => ReactNode; dir?: 1 | -1; speed?: number; label: string; move?: Ref<RailMove> }) {
  const box = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), [copies, setCopies] = useState(2), m = useRef({ x: 0, v: 0, jump: 0, w: 1, hold: false, drag: false, sx: 0, lx: 0, lt: 0, far: 0 });
  useImperativeHandle(move, () => ({ by: (d) => { const card = track.current?.querySelector("li")?.getBoundingClientRect().width ?? 280; m.current.jump += d * card * 2; } }), []);
  useEffect(() => {
    const el = box.current!, tr = track.current!, q = m.current, still = matchMedia("(prefers-reduced-motion: reduce)");
    const size = () => { const f = tr.firstElementChild as HTMLElement | null; if (!f) return; q.w = f.offsetWidth || 1; setCopies(Math.max(2, Math.ceil(el.clientWidth / q.w) + 1)); };
    size(); const ro = new ResizeObserver(size); ro.observe(el); ro.observe(tr.firstElementChild!);
    let id = 0, last = 0;
    const step = (ms: number) => {
      id = requestAnimationFrame(step); const d = last ? Math.min(0.05, (ms - last) / 1000) : 0; last = ms;
      if (!q.drag) { if (!q.hold && !still.matches) q.x += dir * speed * d; if (Math.abs(q.v) > 4) { q.x += q.v * d; q.v *= Math.exp(-3.2 * d); } if (Math.abs(q.jump) > 0.5) { const s = q.jump * Math.min(1, d * 6); q.x += s; q.jump -= s; } }
      q.x = ((q.x % q.w) + q.w) % q.w; tr.style.transform = `translate3d(${-q.x}px,0,0)`;
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(id); last = 0; if (e.isIntersecting) id = requestAnimationFrame(step); }, { rootMargin: "80px" }); io.observe(el);
    // The browser scrolls the box itself when a card outside of it gets the focus. Turn that into a move of the row.
    const focus = (e: FocusEvent) => { q.hold = true; const c = (e.target as HTMLElement).closest("li"); if (!c || !(e.target as HTMLElement).matches(":focus-visible")) return; el.scrollLeft = 0; const a = c.getBoundingClientRect(), b = el.getBoundingClientRect(); if (a.left < b.left + 16) q.jump = a.left - b.left - 16; else if (a.right > b.right - 16) q.jump = a.right - b.right + 16; };
    const blur = () => { q.hold = false; }; el.addEventListener("focusin", focus); el.addEventListener("focusout", blur);
    return () => { cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); el.removeEventListener("focusin", focus); el.removeEventListener("focusout", blur); };
  }, [dir, speed]);
  return (
    <div ref={box} className="rail" role="group" aria-label={label}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") m.current.hold = true; }} onPointerLeave={() => { m.current.hold = false; }}
      onPointerDown={(e) => { if (e.button) return; const q = m.current; q.drag = true; q.v = 0; q.jump = 0; q.far = 0; q.sx = q.lx = e.clientX; q.lt = e.timeStamp; }}
      onPointerMove={(e) => { const q = m.current; if (!q.drag) return; const dx = e.clientX - q.lx, dt = Math.max(1, e.timeStamp - q.lt); q.far = Math.max(q.far, Math.abs(e.clientX - q.sx)); if (q.far > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId); q.x -= dx; q.v = q.v * 0.7 + ((-dx / dt) * 1000) * 0.3; q.lx = e.clientX; q.lt = e.timeStamp; }}
      onPointerUp={() => { m.current.drag = false; }} onPointerCancel={() => { m.current.drag = false; }}
      onClickCapture={(e) => { if (m.current.far > 6) { e.preventDefault(); e.stopPropagation(); m.current.far = 0; } }}>
      <div ref={track} className="rail-track">{Array.from({ length: copies }, (_, i) => <ul key={i} className="flex" aria-hidden={i > 0 || undefined}>{render(i > 0)}</ul>)}</div>
    </div>
  );
}
