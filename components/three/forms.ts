import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * One glass object for each course: a chip, the area under a curve, a strand of DNA and a speech bubble.
 * Everything is built from formulas here, so there is no model to download. The glass is one short shader: clear in the
 * middle, colour gathering at the edges, and the reflection of a photo studio.
 */
export type FormId = "cse-112" | "mat-101" | "cse-115" | "eng-101";
export const poses: Record<FormId, { pose: [number, number, number]; zoom: number }> = {
  "cse-112": { pose: [-0.78, 0, 0.62], zoom: 0.98 }, "mat-101": { pose: [0.24, 0.42, 0], zoom: 0.98 }, "cse-115": { pose: [0.05, 0.3, -0.42], zoom: 0.86 }, "eng-101": { pose: [0.06, -0.42, 0.03], zoom: 0.92 },
};
const shared = /* glsl */ `
  varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform vec3 uDeep, uPale; uniform float uShow, uClear;
  // One light panel of the studio, seen in the reflection r: facing d, with half size s.
  float panel(vec3 r, vec3 d, vec2 s, float soft) { float k = dot(r, d); if (k <= 0.0) return 0.0; vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), d) + vec3(1e-4, 0.0, 0.0)), w = cross(d, u); vec2 p = abs(vec2(dot(r, u), dot(r, w)) / k); vec2 e = smoothstep(s + soft, s - soft, p); return e.x * e.y; }
  float studio(vec3 r) { return panel(r, normalize(vec3(-0.85, 0.35, 0.55)), vec2(0.2, 1.0), 0.035) + 0.7 * panel(r, normalize(vec3(0.95, 0.25, 0.25)), vec2(0.1, 1.1), 0.03) + 0.8 * panel(r, normalize(vec3(0.1, 1.0, 0.35)), vec2(0.7, 0.22), 0.08); }
`;
const vertex = /* glsl */ `varying vec3 vP; varying vec3 vN; varying vec3 vV; void main() { vP = position; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const shell = shared + /* glsl */ `void main() {
  vec3 v = normalize(vV), n = normalize(vN); if (!gl_FrontFacing) n = -n; float nv = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - nv, 1.7), rim = pow(1.0 - nv, 4.5); float light = studio(reflect(-v, n)) * (0.4 + 0.6 * edge);
  vec3 m = mix(uDeep, vec3(0.30, 0.74, 1.0), 0.45), c = mix(mix(vec3(0.74, 0.92, 1.0), m, 0.5), m, smoothstep(0.02, 0.4, edge)); c = mix(c, uDeep * 0.9, smoothstep(0.35, 0.85, edge)); c = mix(c, uPale, smoothstep(0.5, 1.0, rim) * 0.75);
  c *= 0.9 + 0.16 * n.y; float a = mix(uClear, 0.92, smoothstep(0.0, 0.8, edge));
  #ifdef BACK
    a *= 0.62; light *= 0.45;
  #endif
  vec3 o = c * a + light * 0.85; gl_FragColor = vec4(o, min(1.0, a + light * 0.8)) * uShow; }`;
const core = shared + /* glsl */ `uniform vec3 uTint; void main() {
  vec3 v = normalize(vV), n = normalize(vN); if (!gl_FrontFacing) n = -n; float nv = clamp(dot(n, v), 0.0, 1.0), day = 0.5 + 0.5 * dot(n, normalize(vec3(-0.35, 0.75, 0.6)));
  vec3 c = mix(uTint * vec3(0.52, 0.5, 0.56), uTint * 1.06 + 0.03, smoothstep(0.1, 0.95, day)); c = mix(c, uPale, pow(1.0 - nv, 3.0) * 0.45); c += studio(reflect(-v, n)) * 0.42; gl_FragColor = vec4(c, 1.0) * uShow; }`;

type Piece = { geo: THREE.BufferGeometry; tint?: string; at?: THREE.Matrix4 };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), at = (x: number, y: number, z: number, r = 0) => new THREE.Matrix4().makeRotationZ(r).setPosition(x, y, z);
/** A flat shape made thick, with round edges. The faces stay flat, only the edge is smooth. */
function solid(s: THREE.Shape, depth: number, bevel: number): Piece[] {
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 9, curveSegments: 40 }); g.translate(0, 0, -depth / 2);
  const p = g.getAttribute("position").array as Float32Array;
  const cut = (k: number) => { const q = g.groups[k], o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(p.slice(q.start * 3, (q.start + q.count) * 3), 3)); return o; };
  const lids = cut(0); lids.computeVertexNormals(); const side = mergeVertices(cut(1), 1e-4); side.computeVertexNormals(); g.dispose(); return [{ geo: lids }, { geo: side }];
}
/** A rod from a to b */
function rod(a: THREE.Vector3, b: THREE.Vector3, r: number): { geo: THREE.BufferGeometry; at: THREE.Matrix4 } { const d = b.clone().sub(a), g = new THREE.CapsuleGeometry(r, d.length(), 6, 16); return { geo: g, at: new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)) }; }
const sun = "#ffc21f", cup = "#f58a12", navy = "#0d3f8c", white = "#eef6ff", green = "#19a56b";

const build: Record<FormId, () => Piece[]> = {
  "cse-112": () => {
    const out: Piece[] = [{ geo: new RoundedBoxGeometry(1.72, 1.72, 0.4, 9, 0.15) }, { geo: new RoundedBoxGeometry(0.66, 0.66, 0.14, 5, 0.05), tint: sun, at: at(0, 0, 0.02) }, { geo: new RoundedBoxGeometry(0.34, 0.34, 0.06, 4, 0.025), tint: cup, at: at(0, 0, 0.1) }];
    for (let k = 0; k < 4; k++) { const turn = new THREE.Matrix4().makeRotationZ((k * Math.PI) / 2);
      for (let i = 0; i < 6; i++) { const y = (i - 2.5) * 0.235, y0 = (i - 2.5) * 0.1; out.push({ geo: new RoundedBoxGeometry(0.3, 0.1, 0.075, 4, 0.03), tint: "#d6e3f2", at: turn.clone().multiply(at(0.98, y, -0.03)) });
        // A trace on the board: out of the die, a bend, then straight to the pin
        const a = V(0.34, y0, 0), b = V(0.46, y0, 0), c = V(0.46 + Math.abs(y - y0) * 0.6, y, 0), d = V(0.82, y, 0); for (const [p, q] of [[a, b], [b, c], [c, d]]) { const r = rod(p, q, 0.016); out.push({ geo: r.geo, tint: i % 2 ? sun : white, at: turn.clone().multiply(r.at) }); } } }
    return out;
  },
  "mat-101": () => {
    const f = (x: number) => 0.34 + 1.12 * Math.exp(-((x - 0.12) ** 2) / 0.2) + 0.16 * x, lo = -0.86, s = new THREE.Shape(); s.moveTo(-1.06, lo); s.lineTo(1.06, lo); for (let i = 0; i <= 90; i++) { const x = 1.06 - (i / 90) * 2.12; s.lineTo(x, lo + f(x)); } s.closePath();
    const out = solid(s, 0.42, 0.09), n = 9, w = 1.84 / n; for (let i = 0; i < n; i++) { const x = -0.92 + w * (i + 0.5), h = Math.min(f(x - w * 0.4), f(x + w * 0.4)) - 0.2; out.push({ geo: new RoundedBoxGeometry(w * 0.72, h, 0.24, 4, 0.03), tint: i === 6 ? cup : sun, at: at(x, lo + 0.1 + h / 2, 0) }); }
    // The tangent touches the curve in one point
    const x0 = -0.36, k = (f(x0 + 0.001) - f(x0 - 0.001)) / 0.002, y0 = lo + f(x0) + 0.045, d = V(1, k, 0).normalize(), p = V(x0 - 0.03, y0, 0), t = rod(p.clone().addScaledVector(d, -0.62), p.clone().addScaledVector(d, 1.02), 0.026); out.push({ geo: t.geo, tint: navy, at: t.at }, { geo: new THREE.SphereGeometry(0.092, 32, 24), tint: cup, at: at(p.x, p.y, 0) }); return out;
  },
  "cse-115": () => {
    const R = 0.44, H = 2.24, turns = 1.55, out: Piece[] = [], pt = (t: number, side: number) => { const a = t * turns * Math.PI * 2 + side * 2.5; return V(Math.cos(a) * R, (t - 0.5) * H, Math.sin(a) * R); };
    for (const side of [0, 1]) { const c = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => pt(i / 59, side))); out.push({ geo: new THREE.TubeGeometry(c, 220, 0.118, 22) }, { geo: new THREE.TubeGeometry(c, 160, 0.034, 10), tint: side ? navy : cup }); for (const e of [0, 1]) { const q = pt(e, side); out.push({ geo: new THREE.SphereGeometry(0.118, 26, 18), at: at(q.x, q.y, q.z) }); } }
    const pairs = [[sun, navy], [cup, green], [navy, sun], [green, cup]]; for (let i = 0; i < 15; i++) { const t = (i + 0.7) / 15.4, a = pt(t, 0), b = pt(t, 1), m = a.clone().lerp(b, 0.5), u = b.clone().sub(a).normalize(), [p, q] = pairs[(i * 7) % 4], l = rod(a.clone().addScaledVector(u, 0.09), m.clone().addScaledVector(u, -0.045), 0.04), r = rod(m.clone().addScaledVector(u, 0.045), b.clone().addScaledVector(u, -0.09), 0.04); out.push({ ...l, tint: p }, { ...r, tint: q }); }
    return out;
  },
  "eng-101": () => {
    const bubble = (w: number, h: number, r: number, tail: number) => { const s = new THREE.Shape(), x = w / 2, y = h / 2, d = Math.sign(tail); s.moveTo(-x + r, y); s.lineTo(x - r, y); s.absarc(x - r, y - r, r, Math.PI / 2, 0, true); s.lineTo(x, -y + r); s.absarc(x - r, -y + r, r, 0, -Math.PI / 2, true); if (d > 0) { s.lineTo(x * 0.62, -y); s.quadraticCurveTo(x * 0.6, -y - 0.2, x * 0.78, -y - 0.34); s.quadraticCurveTo(x * 0.3, -y - 0.26, x * 0.12, -y); } if (d < 0) { s.lineTo(-x * 0.12, -y); s.quadraticCurveTo(-x * 0.3, -y - 0.26, -x * 0.78, -y - 0.34); s.quadraticCurveTo(-x * 0.6, -y - 0.2, -x * 0.62, -y); } s.lineTo(-x + r, -y); s.absarc(-x + r, -y + r, r, -Math.PI / 2, -Math.PI, true); s.lineTo(-x, y - r); s.absarc(-x + r, y - r, r, Math.PI, Math.PI / 2, true); return s; };
    const big = at(-0.14, 0.42, -0.1), small = at(0.56, -0.46, 0.42), out = [...solid(bubble(1.84, 1.18, 0.34, -1), 0.3, 0.1).map((p) => ({ ...p, at: big })), ...solid(bubble(1.02, 0.6, 0.27, 1), 0.2, 0.08).map((p) => ({ ...p, at: small }))] as Piece[];
    ([[-0.02, 0.29, 1.22, sun], [-0.02, 0.02, 1.22, white], [-0.24, -0.25, 0.78, cup]] as const).forEach(([x, y, w, c]) => out.push({ geo: new RoundedBoxGeometry(w, 0.125, 0.12, 5, 0.058), tint: c, at: big.clone().multiply(at(x, y, 0)) }));
    [-0.24, 0, 0.24].forEach((x, i) => out.push({ geo: new THREE.SphereGeometry(0.076, 26, 20), tint: [sun, cup, sun][i], at: small.clone().multiply(at(x, 0, 0)) })); return out;
  },
};
export type Form = { group: THREE.Group; show: (v: number) => void; dispose: () => void };
export function glassForm(id: FormId): Form {
  const raw = (c: string) => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace), pieces = build[id]();
  const u = { uDeep: { value: raw("#0b57b8") }, uPale: { value: raw("#eaf6ff") }, uShow: { value: 1 }, uClear: { value: 0.2 } }, mix = { uniforms: u, vertexShader: vertex, transparent: true, premultipliedAlpha: true } as const;
  const back = new THREE.ShaderMaterial({ ...mix, defines: { BACK: 1 }, fragmentShader: shell, side: THREE.BackSide, depthWrite: false }), first = new THREE.ShaderMaterial({ ...mix, fragmentShader: "void main() { gl_FragColor = vec4(0.0); }", colorWrite: false }), front = new THREE.ShaderMaterial({ ...mix, fragmentShader: shell, depthFunc: THREE.LessEqualDepth, depthWrite: false }), tints = new Map<string, THREE.ShaderMaterial>();
  const inner = (c: string) => { let m = tints.get(c); if (!m) { m = new THREE.ShaderMaterial({ ...mix, uniforms: { ...u, uTint: { value: raw(c) } }, fragmentShader: core }); tints.set(c, m); } return m; }, g = new THREE.Group();
  const put = (p: Piece, m: THREE.Material, order: number) => { const o = new THREE.Mesh(p.geo, m); if (p.at) o.applyMatrix4(p.at); o.renderOrder = order; g.add(o); };
  for (const p of pieces) { if (p.tint) put(p, inner(p.tint), 1); else { put(p, back, 10); put(p, first, 20); put(p, front, 30); } }
  return { group: g, show: (v) => { u.uShow.value = v; g.visible = v > 0.002; }, dispose: () => { [back, first, front, ...tints.values()].forEach((m) => m.dispose()); pieces.forEach((p) => p.geo.dispose()); } };
}
