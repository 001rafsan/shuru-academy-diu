"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { base } from "@/lib/base";
import type { Stage } from "./stage";
/**
 * The first screen: an open laptop and a daffodil behind it. `children` is a real part of the page, 960 by 600,
 * laid over the screen of the laptop. A still picture is there from the start; the live one takes its place when it is ready.
 */
export function Desk({ className, children }: { className?: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null), face = useRef<HTMLDivElement>(null), [live, setLive] = useState(false);
  useEffect(() => {
    const el = host.current!; let gone = false, st: Stage | null = null, undo = () => {};
    const begin = async () => {
      const [THREE, { stage }, { notebook, pin, shade }, { daffodil }, { skyLight }] = await Promise.all([import("three"), import("./stage"), import("./notebook"), import("./daffodil"), import("./skylight")]); if (gone) return;
      let px = 0, py = 0, tx = 0, ty = 0, told = false, n = 0; const book = notebook(), plant = daffodil(), world = new THREE.Group(), v = new THREE.Vector3(), h0 = plant.head.rotation.clone(), s0 = plant.side.rotation.clone();
      const sun = new THREE.DirectionalLight("#fff0cf", 3), fill = new THREE.DirectionalLight("#bcd9ff", 0.8);
      // The desk itself is not drawn, only the shadow the laptop leaves on it.
      const under = shade(5.2, 4, 0.2, 0.8); under.material.opacity = 0.55; under.position.set(0.1, 0.004, 0.1); book.group.add(under);
      book.group.rotation.y = -0.42; plant.group.scale.setScalar(0.49); plant.group.position.set(0.56, 2.72, -1.7); world.position.y = -1.02; world.add(book.group, plant.group);
      st = stage(el, 23, (dt, t) => {
        if (!told && t > 0) { told = true; setLive(true); } const k = Math.min(1, dt * 3), w = st?.calm ? 0 : 1; px += (tx - px) * k; py += (ty - py) * k;
        world.rotation.y = px * 0.09 * w; plant.head.rotation.set(h0.x + (py * 0.12 + Math.sin(t * 0.7) * 0.018) * w, h0.y + (px * 0.3 + Math.sin(t * 0.5) * 0.03) * w, Math.sin(t * 0.43) * 0.02 * w); plant.side.rotation.set(s0.x + Math.sin(t * 0.8 + 1) * 0.03 * w, s0.y + px * 0.14 * w, 0);
        const s = st, f = face.current; if (!s || !f) return; s.renderer.shadowMap.needsUpdate = n++ % 3 === 0; s.scene.updateMatrixWorld(); f.style.transform = pin(960, 600, book.corners.map((c) => { v.copy(c).applyMatrix4(book.screen.matrixWorld).project(s.camera); return [((v.x + 1) / 2) * s.size.w, ((1 - v.y) / 2) * s.size.h]; })); f.style.visibility = "visible";
      }, (w, h) => { if (!st) return; const d = 12.6 / Math.min(1, (w / h) * 1); st.camera.position.set(0, d * 0.26, d * 0.966); st.camera.lookAt(0, 0.46, 0); st.camera.updateMatrixWorld(); });
      if (!st) { book.dispose(); plant.dispose(); return; } const s = st, r = s.renderer; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
      const env = skyLight([[0, "#a9d0f7"], [0.4, "#f2f8fe"], [0.5, "#fff6dc"], [0.62, "#c9d6e4"], [1, "#7f97b3"]]); s.scene.environment = env; s.scene.environmentIntensity = 0.85;
      sun.position.set(-3.6, 5.6, 4.6); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.2, near: 1, far: 15 }); sun.shadow.bias = -0.0007; sun.shadow.normalBias = 0.022; sun.shadow.radius = 5; fill.position.set(5, 2, 2.5);
      s.scene.add(world, sun, fill); (window as unknown as { __shot?: unknown }).__shot = Object.assign(s, { plant, book, world, under });
      const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; }; addEventListener("pointermove", move, { passive: true });
      undo = () => { removeEventListener("pointermove", move); book.dispose(); plant.dispose(); under.geometry.dispose(); under.material.alphaMap?.dispose(); under.material.dispose(); env.dispose(); };
    };
    // The page comes first: words and pictures are up before the 3D is fetched.
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o: object) => void }).requestIdleCallback; if (idle) idle(() => void begin(), { timeout: 900 }); else setTimeout(() => void begin(), 200);
    return () => { gone = true; undo(); st?.stop(); };
  }, []);
  return <div className={className} aria-hidden="true" data-desk={live || undefined}><img src={`${base}/still/desk.webp`} alt="" fetchPriority="high" draggable={false} className="absolute inset-0 h-full w-full object-contain" style={{ visibility: live ? "hidden" : "visible" }} /><div ref={host} className="absolute inset-0" /><div ref={face} className="absolute left-0 top-0 h-[600px] w-[960px] origin-top-left overflow-hidden" style={{ visibility: "hidden", backfaceVisibility: "hidden" }}>{children}</div></div>;
}
