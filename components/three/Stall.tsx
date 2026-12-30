"use client";
import { useEffect, useRef, useState } from "react";
import { base } from "@/lib/base";
import { photo } from "@/lib/photo";
import { products } from "@/lib/shops";
import type { Kind } from "@/lib/site";
import { useLang } from "../ui/Lang";
import type { Stage } from "./stage";
import type { StallScene } from "./market";
/** Pictures for the counter: things of this kind first, then a few others */
const goodsOf = (k: Kind) => { const a = products.filter((x) => x.s.kind === k), b = products.filter((x) => x.s.kind !== k); return [...a, ...b.filter((_, i) => i % 9 === 0)].slice(0, 7).map((x) => photo(x.p.photo)); };
/** The market stall with the name, the colour and the kind of goods the visitor chose */
export function Stall({ name, color, kind, className }: { name: string; color: string; kind: Kind; className?: string }) {
  const { lang } = useLang(), host = useRef<HTMLDivElement>(null), ref = useRef<StallScene | null>(null), stg = useRef<Stage | null>(null), now = useRef({ name, color, kind }), [live, setLive] = useState(false); now.current = { name, color, kind };
  useEffect(() => { ref.current?.name(name, lang === "bn"); }, [name, lang]); useEffect(() => { ref.current?.color(color); }, [color]); useEffect(() => { void ref.current?.goods(goodsOf(kind)); }, [kind]);
  useEffect(() => {
    const el = host.current!; let gone = false, undo = () => {};
    const begin = async () => {
      const [THREE, { stage }, { stall }, { skyLight }] = await Promise.all([import("three"), import("./stage"), import("./market"), import("./skylight")]); await document.fonts.ready; if (gone) return;
      const a = stall(); let px = 0, tx = 0, told = false; const moon = new THREE.DirectionalLight("#fff1d8", 2.1), st = stage(el, 25, (dt, t) => { if (!told && t > 0) { told = true; setLive(true); } px += (tx - px) * Math.min(1, dt * 3); a.group.rotation.y = -0.42 + (st?.calm ? 0 : px * 0.16 + Math.sin(t * 0.35) * 0.03); a.bulbs(st?.calm ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.6)); }, (w, h) => { if (!st) return; const d = 8.7 / Math.min(1, (w / h) * 0.9); st.camera.position.set(0, 1.75, d); st.camera.lookAt(0, 1.32, 0); });
      if (!st) { a.dispose(); return; } stg.current = st; ref.current = a; const r = st.renderer; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
      const env = skyLight([[0, "#3f79c6"], [0.45, "#a9cbef"], [0.5, "#ffe2ae"], [0.6, "#6a5a4a"], [1, "#2a2a33"]]); st.scene.environment = env; st.scene.environmentIntensity = 0.62;
      moon.position.set(-3.2, 4.6, 5); moon.castShadow = true; moon.shadow.mapSize.set(1536, 1536); Object.assign(moon.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -1.6, near: 1, far: 14 }); moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.02; moon.shadow.radius = 4; st.scene.add(a.group, moon);
      const n = now.current; a.color(n.color); a.name(n.name, lang === "bn"); st.wait(a.goods(goodsOf(n.kind))); (window as unknown as { __stall?: unknown }).__stall = st;
      const move = (e: PointerEvent) => { if (e.pointerType === "mouse") tx = (e.clientX / innerWidth) * 2 - 1; }; addEventListener("pointermove", move, { passive: true }); undo = () => { removeEventListener("pointermove", move); a.dispose(); env.dispose(); };
    };
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); void begin(); }, { rootMargin: "600px 0px" }); io.observe(el);
    return () => { gone = true; io.disconnect(); undo(); ref.current = null; stg.current?.stop(); stg.current = null; };
  }, [lang]);
  return <div ref={host} className={className} aria-hidden="true"><img src={`${base}/still/stall.webp`} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500" style={{ opacity: live ? 0 : 1 }} /></div>;
}
