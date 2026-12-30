"use client";
import { useEffect, useRef, useState } from "react";
import { base } from "@/lib/base";
import type { Stage } from "./stage";
/** The daffodil of the first screen. A still picture is there from the start; the live one takes its place when it is ready, and turns a little towards the pointer. */
export function Flower({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null), [live, setLive] = useState(false);
  useEffect(() => {
    const el = host.current!; let gone = false, st: Stage | null = null, undo = () => {};
    const begin = async () => {
      const [THREE, { stage }, { daffodil }, { skyLight }] = await Promise.all([import("three"), import("./stage"), import("./daffodil"), import("./skylight")]); if (gone) return;
      let px = 0, py = 0, tx = 0, ty = 0, told = false; const f = daffodil(), sun = new THREE.DirectionalLight("#fff0cf", 3.1), fill = new THREE.DirectionalLight("#bcd9ff", 0.7), h0 = f.head.rotation.clone(), s0 = f.side.rotation.clone();
      st = stage(el, 26, (dt, t) => {
        if (!told && t > 0) { told = true; setLive(true); } const k = Math.min(1, dt * 3); px += (tx - px) * k; py += (ty - py) * k; const w = st?.calm ? 0 : 1;
        f.head.rotation.set(h0.x + (py * 0.16 + Math.sin(t * 0.7) * 0.018) * w, h0.y + (px * 0.34 + Math.sin(t * 0.5) * 0.03) * w, Math.sin(t * 0.43) * 0.02 * w); f.side.rotation.set(s0.x + Math.sin(t * 0.8 + 1) * 0.03 * w, s0.y + px * 0.14 * w, 0); f.group.rotation.z = Math.sin(t * 0.45) * 0.008 * w;
        // The sun follows the pointer, so light and shadow move over the petals.
        sun.position.set(-3.4 + px * 3.2 * w, 4.6 - py * 1.6 * w, 5.2);
      }, (w, h) => { if (!st) return; const a = w / h, d = a < 1 ? 11.4 / Math.max(0.72, a) * 0.92 : 11.6; st.camera.position.set(0, -0.35, d); st.camera.lookAt(0, -0.72, 0); });
      if (!st) { f.dispose(); return; } const s = st, r = s.renderer;
      r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
      const env = skyLight([[0, "#5a9fe6"], [0.42, "#dcecfb"], [0.5, "#fff6dc"], [0.6, "#e6dfae"], [1, "#a8ab62"]]); s.scene.environment = env; s.scene.environmentIntensity = 0.8;
      sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5; fill.position.set(5, 1, 3);
      s.scene.add(f.group, sun, sun.target, fill); (window as unknown as { __shot?: unknown }).__shot = s;
      const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; }; addEventListener("pointermove", move, { passive: true });
      undo = () => { removeEventListener("pointermove", move); f.dispose(); env.dispose(); };
    };
    // The page comes first: words and pictures are up before the 3D is fetched.
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o: object) => void }).requestIdleCallback; if (idle) idle(() => void begin(), { timeout: 900 }); else setTimeout(() => void begin(), 200);
    return () => { gone = true; undo(); st?.stop(); };
  }, []);
  return <div ref={host} className={className} aria-hidden="true"><img src={`${base}/still/flower.webp`} alt="" fetchPriority="high" draggable={false} className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500" style={{ opacity: live ? 0 : 1 }} /></div>;
}
