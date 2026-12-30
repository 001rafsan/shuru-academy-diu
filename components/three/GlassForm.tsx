"use client";
import { useEffect, useRef, useState } from "react";
import { base } from "@/lib/base";
import type { Form, FormId } from "./forms";
import type { Stage } from "./stage";
/** The glass object of a course. It turns a little towards the pointer and can be turned by hand. Change `id` and one melts into the next. */
export function GlassForm({ id, className }: { id: FormId; className?: string }) {
  const host = useRef<HTMLDivElement>(null), want = useRef(id), go = useRef<((id: FormId) => void) | null>(null), [live, setLive] = useState(false);
  useEffect(() => { want.current = id; go.current?.(id); }, [id]);
  useEffect(() => {
    const el = host.current!; let gone = false, st: Stage | null = null, undo = () => {};
    const begin = async () => {
      const [{ glassForm, poses }, { stage }] = await Promise.all([import("./forms"), import("./stage")]); if (gone) return;
      type One = { id: FormId; g: Form; v: number }; const on: One[] = []; let now: FormId | null = null, px = 0, py = 0, tx = 0, ty = 0, yaw = 0, vy = 0, held = false, lx = 0, age = 0, told = false;
      st = stage(el, 24, (dt, t) => {
        if (!told) { told = true; setLive(true); } age += dt; px += (tx - px) * Math.min(1, dt * 4); py += (ty - py) * Math.min(1, dt * 4); if (!held) { yaw += vy * dt; vy *= Math.max(0, 1 - dt * 2.4); if (Math.abs(vy) < 0.4) yaw += (Math.round(yaw / (Math.PI * 2)) * Math.PI * 2 - yaw) * Math.min(1, dt * 0.7); }
        const calm = st?.calm, k = calm ? 0 : 1;
        for (let i = on.length - 1; i >= 0; i--) { const o = on[i], mine = o.id === now; o.v = Math.max(0, Math.min(1, o.v + (mine ? dt / 0.7 : -dt / 0.38) * (calm ? 99 : 1))); if (!mine && !o.v) { st!.scene.remove(o.g.group); o.g.dispose(); on.splice(i, 1); continue; }
          const e = o.v * o.v * (3 - 2 * o.v), { pose: [x, y, z], zoom } = poses[o.id]; o.g.show(e); o.g.group.scale.setScalar(zoom * (0.86 + 0.14 * e)); o.g.group.rotation.set(x + py * 0.16 * k, y + yaw + px * 0.36 * k + Math.sin(t * 0.42) * 0.12 * k + (1 - e) * (mine ? -0.5 : 0.35) * k, z, "YXZ"); o.g.group.position.y = Math.sin(t * 0.8) * 0.025 * k; }
      }, (w, h) => { if (!st) return; const d = 6.1 / Math.min(1, (w / h) * 1.02); st.camera.position.set(0, 0, d); st.camera.lookAt(0, 0, 0); });
      if (!st) return; const s = st;
      const show = (k: FormId) => { now = k; if (on.some((o) => o.id === k)) return; const g = glassForm(k); g.show(age ? 0 : 1); s.scene.add(g.group); on.push({ id: k, g, v: age ? 0 : 1 }); }; go.current = show; show(want.current); (window as unknown as { __glass?: unknown }).__glass = s;
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); if (e.pointerType === "mouse" && !held) { tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))); ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (innerHeight / 2))); } if (held) { const d = (e.clientX - lx) * 0.01; yaw += d; vy = d * 45; lx = e.clientX; } }, down = (e: PointerEvent) => { held = true; vy = 0; lx = e.clientX; el.setPointerCapture(e.pointerId); }, up = () => { held = false; };
      addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", up);
      undo = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); el.removeEventListener("pointerdown", down); on.forEach((o) => o.g.dispose()); };
    };
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o: object) => void }).requestIdleCallback; if (idle) idle(() => void begin(), { timeout: 900 }); else setTimeout(() => void begin(), 200); }, { rootMargin: "500px 0px" }); io.observe(el);
    return () => { gone = true; io.disconnect(); undo(); go.current = null; st?.stop(); };
  }, []);
  return <div ref={host} className={className} aria-hidden="true" style={{ touchAction: "pan-y", cursor: "grab" }}><img src={`${base}/still/${id}.webp`} alt="" width={900} height={900} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500" style={{ opacity: live ? 0 : 1 }} /></div>;
}
