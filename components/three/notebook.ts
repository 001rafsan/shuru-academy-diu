import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
/** An open laptop, built from formulas. The picture on its screen is part of the page: `corners` says where the screen is. */
const W = 3.3, D = 2.2, H = 0.1, SW = 3.1, SH = SW / 1.6;
/** A soft shadow for things that stand on a table: a dark shape with blurred edges, `w` by `d` large */
export function shade(w: number, d: number, round: number, blur: number) { const c = document.createElement("canvas"), k = 512 / Math.max(w, d); c.width = c.height = 512; const g = c.getContext("2d")!; g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); const W = (w - blur * 2) * k, D = (d - blur * 2) * k; g.shadowColor = "#fff"; g.shadowBlur = blur * k * 0.74; g.shadowOffsetX = 2000; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(256 - W / 2 - 2000, 256 - D / 2, W, D, round * k); g.fill(); const map = new THREE.CanvasTexture(c), s = Math.max(w, d), o = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: "#041a44", alphaMap: map, transparent: true, depthWrite: false, toneMapped: false })); o.rotation.x = -Math.PI / 2; o.position.y = 0.004; return o; }
export type Notebook = { group: THREE.Group; corners: THREE.Vector3[]; screen: THREE.Object3D; dispose: () => void };
export function notebook(): Notebook {
  const group = new THREE.Group(), trash: { dispose: () => void }[] = [], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
  const add = (to: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(keep(g), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
  const metal = keep(new THREE.MeshStandardMaterial({ color: "#c4cfdc", metalness: 0.6, roughness: 0.38 })), edge = keep(new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0.85, roughness: 0.2 })), dark = keep(new THREE.MeshStandardMaterial({ color: "#141b2a", roughness: 0.42, metalness: 0.2 })), key = keep(new THREE.MeshStandardMaterial({ color: "#1f2839", roughness: 0.55 })), pad = keep(new THREE.MeshStandardMaterial({ color: "#b9c6d5", metalness: 0.5, roughness: 0.28 })), black = keep(new THREE.MeshStandardMaterial({ color: "#070b14", roughness: 0.2 }));
  // Body: a slab with a bright cut edge, a sunken well for the keys and a pad
  add(group, new RoundedBoxGeometry(W, H, D, 5, 0.045), metal, 0, H / 2, 0); add(group, new RoundedBoxGeometry(W + 0.012, 0.02, D + 0.012, 3, 0.01), edge, 0, H * 0.62, 0);
  const wellZ = -0.32, top = H + 0.002; add(group, new RoundedBoxGeometry(2.9, 0.012, 1.06, 3, 0.005), dark, 0, top, wellZ); add(group, new RoundedBoxGeometry(1.14, 0.008, 0.68, 3, 0.003), pad, 0, top, 0.68);
  const rows: [string, number][][] = ["`1234567890-=", "QWERTYUIOP[]", "ASDFGHJKL;'", "ZXCVBNM,./"].map((r) => [...r].map((c) => [c, 1] as [string, number])); rows[0].push(["", 1.6]); rows[1].unshift(["", 1.6]); rows[1].push(["", 1]); rows[2].unshift(["", 1.85]); rows[2].push(["", 1.75]); rows[3].unshift(["", 2.35]); rows[3].push(["", 2.25]); rows.push([["", 1.2], ["", 1.1], ["", 1.1], ["", 6.2], ["", 1.1], ["", 1.1], ["", 0.93], ["", 0.93], ["", 0.94]]);
  const c = document.createElement("canvas"); c.width = 2048; c.height = 748; const g = c.getContext("2d")!; g.fillStyle = "#e8eef7"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 50px system-ui, sans-serif";
  const caps: THREE.BufferGeometry[] = [];
  rows.forEach((r, i) => { const all = r.reduce((s, k) => s + k[1], 0), u = 2.8 / all, z = wellZ - 0.4 + i * 0.2; let x = -1.4; for (const [ch, w] of r) { const kw = w * u - 0.026; caps.push(new RoundedBoxGeometry(kw, 0.04, 0.17, 2, 0.014).translate(x + (w * u) / 2, top + 0.018, z)); if (ch) g.fillText(ch, ((x + (w * u) / 2 + 1.45) / 2.9) * 2048, ((z - wellZ + 0.53) / 1.06) * 748); x += w * u; } });
  add(group, mergeGeometries(caps), key); caps.forEach((k) => k.dispose());
  const letters = keep(new THREE.CanvasTexture(c)); letters.colorSpace = THREE.SRGBColorSpace; letters.anisotropy = 8; const print = add(group, new THREE.PlaneGeometry(2.9, 1.06), keep(new THREE.MeshBasicMaterial({ map: letters, transparent: true, depthWrite: false })), 0, top + 0.0405, wellZ); print.rotation.x = -Math.PI / 2; print.castShadow = false;
  // Lid
  const lid = new THREE.Group(); lid.position.set(0, H * 0.9, -D / 2 + 0.03); lid.rotation.x = -0.27; group.add(lid); const LH = SH + 0.2;
  add(lid, new RoundedBoxGeometry(W, LH, 0.05, 5, 0.024), metal, 0, LH / 2 + 0.03, -0.03); add(lid, new RoundedBoxGeometry(W - 0.03, LH - 0.03, 0.012, 3, 0.005), black, 0, LH / 2 + 0.03, -0.002); const bar = add(group, new THREE.CylinderGeometry(0.045, 0.045, W * 0.72, 20), dark, 0, H * 0.86, -D / 2 + 0.03); bar.rotation.z = Math.PI / 2;
  const screen = add(lid, new THREE.PlaneGeometry(SW, SH), keep(new THREE.MeshBasicMaterial({ color: "#0b2f6b" })), 0, LH / 2 + 0.03, 0.0065); screen.castShadow = false;
  return { group, screen, corners: [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => new THREE.Vector3((x * SW) / 2, (y * SH) / 2, 0)), dispose: () => trash.forEach((x) => x.dispose()) };
}
/** The CSS transform that lays a box of w by h pixels over the four points (from the top left, clockwise) */
export function pin(w: number, h: number, p: [number, number][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, k = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / k, i = (dx1 * dy3 - dx3 * dy1) / k;
  return `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + i * x3) / h, (y3 - y0 + i * y3) / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].map((n) => +n.toFixed(7)).join(",")})`;
}
