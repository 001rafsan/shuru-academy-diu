import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
/** A small market stall in the evening: striped cloth, wood, warm bulbs, real product pictures standing on the counter. Built from formulas; only the pictures are loaded. */
const W = 3.3;
/** Planks with grain, painted once */
function wood(base: string, dark: string, planks: number, along: boolean) {
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d")!; let q = 7; const rnd = () => ((q = (q * 16807) % 2147483647) / 2147483647); g.fillStyle = base; g.fillRect(0, 0, 512, 512); const h = 512 / planks;
  for (let i = 0; i < planks; i++) { g.save(); g.beginPath(); g.rect(0, i * h, 512, h); g.clip(); g.globalAlpha = 0.1 + rnd() * 0.16; g.fillStyle = rnd() > 0.5 ? dark : "#fff3dc"; g.fillRect(0, i * h, 512, h); for (let k = 0; k < 46; k++) { const y = i * h + rnd() * h, a = 1 + rnd() * 5, f = 0.004 + rnd() * 0.01, o = rnd() * 9; g.globalAlpha = 0.06 + rnd() * 0.18; g.strokeStyle = dark; g.lineWidth = 0.5 + rnd() * 1.6; g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x * f + o) * a); g.stroke(); } g.globalAlpha = 0.75; g.fillStyle = dark; g.fillRect(0, (i + 1) * h - 2.4, 512, 2.4); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (!along) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; } return t;
}
/** The striped cloth: a gentle sag, then a scalloped edge that hangs down */
function cloth(which: 0 | 1) {
  const N = 11, w = W + 0.34, pos: number[] = [], idx: number[] = [], back = [2.72, -0.72], front = [2.2, 0.98], A = 14, D = 6, X = 10;
  for (let s = which; s < N; s += 2) { const from = pos.length / 3; for (let i = 0; i <= X; i++) { const u = (s + i / X) / N, x = (u - 0.5) * w, wave = Math.sin((i / X) * Math.PI) * 0.028;
      for (let j = 0; j <= A; j++) { const v = j / A; pos.push(x, back[0] + (front[0] - back[0]) * v - Math.sin(v * Math.PI) * 0.09 + wave * Math.sin(v * Math.PI * 0.5 + 0.4), back[1] + (front[1] - back[1]) * v); }
      const drop = 0.17 + Math.sin((i / X) * Math.PI) * 0.12; for (let j = 1; j <= D; j++) { const v = j / D; pos.push(x, front[0] - drop * v + wave * 0.4, front[1] + 0.035 * Math.sin(v * 2.2) + wave * 0.9 * (0.4 + v)); } }
    const H = A + D + 1; for (let i = 0; i < X; i++) for (let j = 0; j < H - 1; j++) { const a = from + i * H + j, b = a + H; idx.push(a, a + 1, b, b, a + 1, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export type StallScene = { group: THREE.Group; name: (t: string, bn: boolean) => void; color: (c: string) => void; goods: (urls: string[]) => Promise<void>; bulbs: (v: number) => void; dispose: () => void };
export function stall(): StallScene {
  const group = new THREE.Group(), trash: { dispose: () => void }[] = [], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(keep(g), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; group.add(o); return o; };
  const oak = keep(new THREE.MeshStandardMaterial({ map: keep(wood("#c58b4e", "#6b3d17", 3, true)), roughness: 0.62 })), pale = keep(new THREE.MeshStandardMaterial({ map: keep(wood("#d9a868", "#7a4a1f", 5, false)), roughness: 0.7 })), post = keep(new THREE.MeshStandardMaterial({ map: keep(wood("#b97d42", "#5d3413", 2, false)), roughness: 0.65 }));
  const dye = keep(new THREE.MeshStandardMaterial({ color: "#d42a22", roughness: 0.86, side: THREE.DoubleSide })), white = keep(new THREE.MeshStandardMaterial({ color: "#fdf6e8", roughness: 0.86, side: THREE.DoubleSide }));
  mesh(cloth(0), dye); mesh(cloth(1), white);
  // Counter
  for (let i = 0; i < 9; i++) mesh(new RoundedBoxGeometry(W / 9 - 0.012, 0.9, 0.06, 2, 0.012), pale, (i - 4) * (W / 9), 0.47, 0.72); for (const x of [-1, 1]) mesh(new RoundedBoxGeometry(0.06, 0.9, 1.1, 2, 0.012), pale, (x * W) / 2 - x * 0.03, 0.47, 0.2);
  mesh(new RoundedBoxGeometry(W + 0.2, 0.09, 1.28, 4, 0.03), oak, 0, 0.965, 0.22); mesh(new RoundedBoxGeometry(W - 0.06, 0.055, 0.42, 3, 0.02), oak, 0, 1.63, -0.5);
  for (const x of [-1, 1]) for (const [z, h] of [[-0.66, 2.72], [0.86, 2.2]]) mesh(new RoundedBoxGeometry(0.085, h, 0.085, 3, 0.02), post, (x * (W - 0.02)) / 2, h / 2, z); mesh(new RoundedBoxGeometry(W, 0.06, 0.06, 3, 0.02), post, 0, 2.18, 0.87);
  // Sign on the front of the counter
  const c = document.createElement("canvas"); c.width = 1536; c.height = 384; const x2 = c.getContext("2d")!, sign = keep(new THREE.CanvasTexture(c)); sign.colorSpace = THREE.SRGBColorSpace; sign.anisotropy = 8; const board = mesh(new RoundedBoxGeometry(2.36, 0.59, 0.05, 4, 0.024), keep(new THREE.MeshStandardMaterial({ color: "#d42a22", roughness: 0.5 })), 0, 0.5, 0.775), face = mesh(new THREE.PlaneGeometry(2.24, 0.56), keep(new THREE.MeshStandardMaterial({ map: sign, transparent: true, roughness: 0.55 })), 0, 0.5, 0.803); face.castShadow = false;
  // Bulbs on a wire
  const pts = Array.from({ length: 60 }, (_, i) => { const u = i / 59, k = (u * 4) % 1; return new THREE.Vector3((u - 0.5) * (W + 0.1), 1.98 - Math.sin(k * Math.PI) * 0.12, 0.93); }); const wire = new THREE.CatmullRomCurve3(pts); mesh(new THREE.TubeGeometry(wire, 160, 0.007, 6), keep(new THREE.MeshStandardMaterial({ color: "#1b1b20", roughness: 0.6 })));
  const glow = keep(new THREE.MeshBasicMaterial({ color: "#ffdf9a", toneMapped: false })), halo = keep(new THREE.SpriteMaterial({ map: keep(soft()), color: "#ffc55e", transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })), cap = keep(new THREE.MeshStandardMaterial({ color: "#22252e", roughness: 0.5 })), ball = keep(new THREE.SphereGeometry(0.043, 20, 16)), neck = keep(new THREE.CylinderGeometry(0.02, 0.024, 0.05, 12));
  for (let i = 0; i < 9; i++) { const p = wire.getPointAt((i + 0.5) / 9), b = new THREE.Mesh(ball, glow), n = new THREE.Mesh(neck, cap), h = new THREE.Sprite(halo); b.position.set(p.x, p.y - 0.085, p.z); b.scale.y = 1.2; n.position.set(p.x, p.y - 0.028, p.z); h.position.copy(b.position); h.scale.setScalar(0.42); group.add(b, n, h); }
  const lamps = [-0.95, 0.95].map((x) => { const l = new THREE.PointLight("#ffbf6b", 3.2, 5, 1.7); l.position.set(x, 1.85, 0.45); group.add(l); return l; });
  const ground = mesh(new THREE.CircleGeometry(7, 48), keep(new THREE.ShadowMaterial({ opacity: 0.42 }))); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  // Products: cut-out photographs that stand on the wood
  let goods: THREE.Mesh[] = [], turn = 0; const loader = new THREE.TextureLoader(), clear = () => { goods.forEach((m) => { group.remove(m); m.geometry.dispose(); const k = m.material as THREE.MeshStandardMaterial; k.map?.dispose(); k.emissiveMap?.dispose(); k.dispose(); }); goods = []; };
  const seat: [number, number, number, number][] = [[-1.22, 1.01, 0.42, 0.6], [-0.42, 1.01, 0.5, 0.56], [0.42, 1.01, 0.44, 0.6], [1.2, 1.01, 0.5, 0.56], [-0.86, 1.66, -0.44, 0.44], [0.02, 1.66, -0.44, 0.46], [0.88, 1.66, -0.44, 0.44]];
  return {
    group, bulbs: (v) => { halo.opacity = 0.42 + v * 0.2; lamps.forEach((l) => (l.intensity = 2.9 + v * 0.7)); },
    color: (v) => { dye.color.set(v); (board.material as THREE.MeshStandardMaterial).color.set(v); },
    name: (t, bn) => { const f = getComputedStyle(document.body).fontFamily; x2.clearRect(0, 0, 1536, 384); x2.fillStyle = "#fffaf0"; x2.textAlign = "center"; x2.textBaseline = "alphabetic"; let z = 210; do { z -= 6; x2.font = `650 ${z}px ${f}`; } while (z > 60 && x2.measureText(t).width > 1400); x2.fillText(t, 768, 192 + z * (bn ? 0.26 : 0.34)); sign.needsUpdate = true; },
    goods: async (urls) => {
      const my = ++turn, all = await Promise.all(seat.map((_, i) => loader.loadAsync(urls[i % urls.length]).catch(() => null))); if (my !== turn) { all.forEach((t) => t?.dispose()); return; } clear();
      all.forEach((map, i) => { if (!map) return; const im = map.image as HTMLImageElement, k = document.createElement("canvas"); k.width = k.height = 80; const g = k.getContext("2d", { willReadFrequently: true })!; g.drawImage(im, 0, 0, 80, 80); const d = g.getImageData(0, 0, 80, 80).data; let x0 = 80, x1 = 0, y0 = 80, y1 = 0; for (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) if (d[(y * 80 + x) * 4 + 3] > 90) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); } if (x1 <= x0) return;
        // Only the part of the picture that holds the thing, so that it really touches the wood
        const w = (x1 - x0) / 80, h = (y1 - y0) / 80, [sx, sy, sz, size] = seat[i], big = size / Math.max(h, w * 0.86), geo = new THREE.PlaneGeometry(w * big, h * big), uv = geo.getAttribute("uv") as THREE.BufferAttribute; for (let q = 0; q < 4; q++) uv.setXY(q, x0 / 80 + uv.getX(q) * w, 1 - y1 / 80 + uv.getY(q) * h); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
        const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: i < 4 ? 0.62 : 0.4, color: "#8f8a84", alphaTest: 0.45, roughness: 0.9 })); m.position.set(sx, sy + (h * big) / 2 - 0.004, sz); m.castShadow = true; group.add(m); goods.push(m); });
    },
    dispose: () => { turn++; clear(); trash.forEach((x) => x.dispose()); },
  };
}
/** A soft round spot of light */
function soft() { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.36)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
