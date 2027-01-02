import * as THREE from "three";
/**
 * A daffodil made from formulas: six petals, a ruffled cup, stamens, a bent stem, leaves and a few drops of water.
 * Petals are thin, so light that falls on the far side shines through (see `leafy`).
 */
const { sin, cos, PI, pow, abs, max, min, sqrt } = Math;
const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const mixc = (a: THREE.Color, b: THREE.Color, k: number) => a.clone().lerp(b, max(0, min(1, k)));
const col = (h: string) => new THREE.Color(h);
/** Stands in for the shade deep inside the flower */
const soft = (a: number, b: number, x: number) => { const k = max(0, min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
type Point = (u: number, v: number) => [number, number, number];
/** A surface from a formula, with a colour for every point */
function sheet(nu: number, nv: number, p: Point, paint: (u: number, v: number) => THREE.Color, wrap = false) {
  const pos: number[] = [], c: number[] = [], uv: number[] = [], ix: number[] = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv; pos.push(...p(u, v)); const k = paint(u, v); c.push(k.r, k.g, k.b); uv.push(v, u); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  // Close the seam of a round surface.
  if (wrap) { const n = g.attributes.normal; for (let i = 0; i <= nu; i++) { const a = i * (nv + 1), b = a + nv, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } }
  return g;
}
const LEN = 1.62;
/** One petal in its own space: base at the middle, tip along y, front towards z */
const petalAt = (seed: number, wide: number, back: number): Point => { const r = rnd(seed * 7919 + 13), a = r() * 6, b = r() * 6, tw = (r() - 0.5) * 0.5, lean = (r() - 0.5) * 0.16; return (u, v) => {
  const s = v * 2 - 1, w = wide * 1.92 * pow(u + 0.035, 0.62) * pow(max(0, 1 - u), 0.6) * (1 - 0.1 * u), x0 = w * s, edge = s * s;
  // Curved along its length, folded along the middle, wavy towards the rim.
  let z = back * pow(u, 1.7) + 0.2 * sin(u * PI) - 0.2 * edge * w * (0.55 + u) + 0.05 * abs(s) * (1 - u);
  z += (0.066 * sin(5.2 * u + 2.1 * s + a) + 0.046 * sin(10.5 * u - 3.4 * s + b) + 0.02 * sin(19 * u + 5 * s + a)) * u * (0.25 + 0.75 * edge); z += (0.008 * cos(s * 21 + 0.8 * sin(u * 4 + a)) + 0.005 * cos(s * 43 + b)) * sin(u * PI) + 0.03 * Math.exp(-s * s * 55) * sin(min(1, u * 1.1) * PI);
  const t = tw * u * u, x = x0 * cos(t) + lean * u * u + 0.012 * sin(u * 23 + b) * s * u, y = u * LEN * (1 + 0.02 * sin(s * 5 + a) * u); return [x, y, z + x0 * sin(t)]; }; };
/** Radius and depth of the cup, from its bottom to the ruffled lip */
const cupAt: Point = (u, v) => { const a = v * PI * 2, lip = pow(max(0, (u - 0.6) / 0.4), 2.1), r = 0.27 + 0.15 * pow(u, 1.5) + 0.2 * lip, wave = lip * (0.034 * sin(a * 11 + 0.6 + 0.8 * sin(a * 3)) + 0.026 * sin(a * 17 + 2 * sin(a * 2)) + 0.016 * sin(a * 31 + 1)) + 0.0055 * cos(a * 36) * (0.25 + u), q = r + wave; return [q * cos(a), q * sin(a), 0.03 + 1.12 * u - 0.12 * lip + lip * 0.075 * sin(a * 11 + 2.1 + 0.8 * sin(a * 3)) + lip * 0.045 * sin(a * 19 + 1)]; };

/** Lets the light behind a thin petal shine through it */
const through = (m: THREE.MeshPhysicalMaterial, k: number, tint: string) => { const c = col(tint); m.onBeforeCompile = (s) => { s.uniforms.uThrough = { value: k }; s.uniforms.uTint = { value: c }; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uThrough; uniform vec3 uTint;").replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
  { float back = max(0.0, dot(-normal, directionalLights[0].direction)); float glow = pow(max(0.0, dot(-geometryViewDir, directionalLights[0].direction)), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * uTint * directionalLights[0].color * (back * 0.32 + glow * 0.4) * uThrough; }
  #endif`); }; m.customProgramCacheKey = () => "through"; return m; };
/** Fine lines along the petal */
function veins() {
  const w = 512, h = 512, c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d")!, r = rnd(99); x.fillStyle = "#808080"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) { const s = r() * 2 - 1, up = r() > 0.5; x.strokeStyle = up ? `rgba(255,255,255,${0.06 + r() * 0.16})` : `rgba(0,0,0,${0.06 + r() * 0.18})`; x.lineWidth = 0.7 + r() * 2.2; x.beginPath(); for (let k = 0; k <= 24; k++) { const u = k / 24, px = w / 2 + (s * w) / 2 + sin(u * 5 + i) * 3; if (k) x.lineTo(px, u * h); else x.moveTo(px, 0); } x.stroke(); }
  for (let i = 0; i < 1800; i++) { x.fillStyle = r() > 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)"; x.fillRect(r() * w, r() * h, 1 + r() * 2, 2 + r() * 12); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
/** Where stems and leaves come together, out of sight behind the laptop */
const ROOT = new THREE.Vector3(0.36, -4.3, -1.36);
export type Flower = { group: THREE.Group; head: THREE.Group; side: THREE.Group; dispose: () => void };
export function daffodil(): Flower {
  const trash: { dispose: () => void }[] = [], keep = <V extends { dispose: () => void }>(x: V) => { trash.push(x); return x; };
  const bump = keep(veins()), pale = col("#ffe45c"), mid = col("#ffd21f"), warm = col("#ffb70f"), leaf = col("#b7c93a");
  const petalMat = keep(through(new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.56, bumpMap: bump, bumpScale: 3.2, emissive: col("#c98600"), emissiveIntensity: 0.13, sheen: 0.4, sheenRoughness: 0.5, sheenColor: col("#fff3b0"), specularIntensity: 0.45 }), 1.15, "#ffd84a"));
  const cupMat = keep(through(new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.44, bumpMap: bump, bumpScale: 1.6, emissive: col("#d86a00"), emissiveIntensity: 0.24, specularIntensity: 0.55 }), 1.6, "#ff9f2a"));
  const greenMat = keep(through(new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, bumpMap: bump, bumpScale: 0.7, specularIntensity: 0.4 }), 0.8, "#c8e060"));
  const petals = [0, 1, 2, 3, 4, 5].map((i) => { const inner = i % 2 === 1; return keep(sheet(46, 26, petalAt(i + 3, inner ? 0.56 : 0.66, inner ? 0.05 : -0.2), (u, v) => { const s = abs(v * 2 - 1); return mixc(mixc(mixc(leaf, mid, u * 3.6), pale, u * 0.7 + s * 0.38), warm, max(0, 0.34 - u) * 1.2 + (0.1 * sin(v * 52 + i) + 0.07 * sin(v * 97)) * sin(u * PI) + 0.1 * pow(u, 9)).multiplyScalar(0.6 + 0.4 * soft(0.1, 0.52, u) - 0.05 * Math.exp(-s * s * 90)); })); });
  const cup = keep(sheet(44, 220, cupAt, (u, v) => mixc(mixc(col("#b9930f"), col("#ffb81c"), u * 2.6), col("#ff8a12"), pow(u, 6) * 0.9 + 0.05 * sin(v * PI * 72) * u).multiplyScalar(0.34 + 0.66 * soft(0, 0.62, u)), true));
  const tube = (r0: number, r1: number, len: number, a: string, b: string, bulge = 0) => keep(sheet(16, 28, (u, v) => { const r = r0 + (r1 - r0) * u + bulge * sin(u * PI), t = v * PI * 2; return [r * cos(t), r * sin(t), u * len]; }, (u) => mixc(col(a), col(b), u), true));
  const floor = keep(new THREE.CircleGeometry(0.29, 32)); floor.setAttribute("color", new THREE.Float32BufferAttribute(Array.from({ length: floor.attributes.position.count }, (_, i) => (i ? [0.22, 0.16, 0.005] : [0.06, 0.08, 0.004])).flat(), 3));
  const back = tube(0.1, 0.3, 0.62, "#86a832", "#f0c61f"), pod = tube(0.1, 0.1, 0.4, "#4f7d2a", "#7a9f35", 0.1);
  const line = (pts: [number, number, number][], r: (u: number) => number, a: string, b: string, n = 60, flat = 1) => { const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), f = curve.computeFrenetFrames(n, false); return keep(sheet(n, 14, (u, v) => { const i = Math.round(u * n), p = curve.getPoint(u), t = v * PI * 2, R = r(u), N = f.normals[i], B = f.binormals[i]; return [p.x + R * (cos(t) * N.x + flat * sin(t) * B.x), p.y + R * (cos(t) * N.y + flat * sin(t) * B.y), p.z + R * (cos(t) * N.z + flat * sin(t) * B.z)]; }, (u) => mixc(col(a), col(b), u), true)); };
  const thread = keep(sheet(10, 8, (u, v) => { const t = v * PI * 2, r = 0.017; return [r * cos(t), r * sin(t), u * 0.66]; }, () => col("#ffd640"), true)), anther = keep(new THREE.SphereGeometry(1, 10, 8)), pistil = keep(sheet(12, 10, (u, v) => { const t = v * PI * 2, r = 0.03 + 0.045 * pow(u, 14); return [r * cos(t), r * sin(t), u * 0.94]; }, () => col("#e6dd72"), true)), pollen = keep(new THREE.MeshStandardMaterial({ color: "#ffc21c", roughness: 0.95 }));
  // Dew. One drop is a flattened ball that only shows its rim and its highlight.
  const dewGeo = keep(new THREE.SphereGeometry(1, 18, 12)), dewMat = keep(new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, uniforms: { uSun: { value: new THREE.Vector3(-0.5, 0.6, 0.6) } },
    vertexShader: "varying vec3 vN; void main() { vN = normalize(mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix) * (normal / vec3(1.0, 1.0, 0.38))); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec3 vN; uniform vec3 uSun; void main() { vec3 n = normalize(vN); float side = dot(n.xy, normalize(uSun.xy)), rim = 1.0 - n.z; float dark = smoothstep(-0.1, 0.9, side) * 0.55 * smoothstep(0.02, 0.5, rim) + smoothstep(0.55, 1.0, rim) * 0.28; float glow = smoothstep(0.1, 0.85, -side) * smoothstep(0.05, 0.6, rim) * (1.0 - smoothstep(0.75, 1.0, rim)); float dot1 = smoothstep(0.955, 0.985, dot(n, normalize(uSun + vec3(0.0, 0.0, 1.1)))); vec3 c = vec3(0.45, 0.24, 0.0) * dark + vec3(1.0, 0.95, 0.66) * glow * 0.85 + vec3(1.0) * dot1; gl_FragColor = vec4(c, clamp(dark + glow * 0.6 + dot1, 0.0, 1.0)); }" }));

  const make = (dew: boolean) => {
    const h = new THREE.Group(), add = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D = h, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; to.add(o); return o; };
    [0, 1, 2, 3, 4, 5].forEach((i) => { const p = add(petals[i], petalMat); p.rotation.z = (i * PI) / 3 + [0.05, -0.03, 0.04, 0.02, -0.05, 0.03][i]; p.position.z = i % 2 ? 0.05 : -0.02; });
    add(cup, cupMat); const f = add(floor, greenMat, h, false); f.position.z = 0.05; const b = add(back, petalMat); b.position.z = -0.6; const o = add(pod, greenMat); o.position.z = -0.98;
    for (let i = 0; i < 6; i++) { const a = (i * PI) / 3 + 0.3, t = add(thread, cupMat, h, false); t.position.set(0.1 * cos(a), 0.1 * sin(a), 0.05); t.rotation.set(-0.05 * sin(a), 0.05 * cos(a), 0); const k = add(anther, pollen, h, false); k.scale.set(0.034, 0.034, 0.1); k.position.set(0.132 * cos(a), 0.132 * sin(a), 0.72); k.rotation.z = a; }
    add(pistil, cupMat, h, false);
    if (dew) { const r = rnd(4242), list: THREE.Matrix4[] = [], q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
      for (let n = 0; n < 54; n++) { const i = Math.floor(r() * 6), inner = i % 2 === 1, f = petalAt(i + 3, inner ? 0.56 : 0.66, inner ? 0.05 : -0.2), u = 0.36 + r() * 0.52, v = 0.16 + r() * 0.68, e = 0.01, p = new THREE.Vector3(...f(u, v)), du = new THREE.Vector3(...f(u + e, v)).sub(p), dv = new THREE.Vector3(...f(u, v + e)).sub(p), nrm = dv.cross(du).normalize(); if (nrm.z < 0) nrm.negate(); const s = 0.012 + pow(r(), 2.4) * 0.044, m = new THREE.Matrix4().compose(p.addScaledVector(nrm, s * 0.35), q.setFromUnitVectors(Z, nrm), new THREE.Vector3(s, s, s * 0.62)), turn = new THREE.Matrix4().makeRotationZ((i * PI) / 3 + [0.05, -0.03, 0.04, 0.02, -0.05, 0.03][i]).setPosition(0, 0, inner ? 0.05 : -0.02); list.push(turn.multiply(m)); }
      const d = new THREE.InstancedMesh(dewGeo, dewMat, list.length); list.forEach((m, i) => d.setMatrixAt(i, m)); d.renderOrder = 5; h.add(d); }
    return h;
  };
  const group = new THREE.Group(), whole = (dew: boolean, pose: [number, number], neck: [number, number, number][]) => { const g = new THREE.Group(), h = make(dew); h.rotation.set(pose[0], pose[1], 0, "YXZ"); g.add(h); const s = new THREE.Mesh(line(neck, (u) => 0.095 + 0.02 * u, "#7f9f38", "#3f7a34", 70), greenMat); s.castShadow = s.receiveShadow = true; g.add(s); return { g, h }; };
  const tail = (p: [number, number]) => { const e = new THREE.Euler(p[0], p[1], 0, "YXZ"), a = new THREE.Vector3(0, 0, -0.94).applyEuler(e), b = new THREE.Vector3(0, 0, -1.3).applyEuler(e); return [a, b]; };
  const main: [number, number] = [0.06, -0.3], [a, b] = tail(main), one = whole(true, main, [[a.x, a.y, a.z], [b.x, b.y - 0.02, b.z], [b.x * 1.12, b.y - 0.42, b.z - 0.14], [b.x * 1.06, b.y - 1.5, b.z - 0.1], [ROOT.x + 0.04, ROOT.y - 0.3, ROOT.z]]); group.add(one.g);
  const at: [number, number, number] = [1.62, -1.3, -0.7], second: [number, number] = [0.14, 0.5], [c, d] = tail(second), two = whole(false, second, [[c.x, c.y, c.z], [d.x, d.y - 0.02, d.z], [d.x * 1.15, d.y - 0.4, d.z - 0.06], ...([[1.36, -2.7, -1.36], [ROOT.x + 0.16, ROOT.y - 0.3, ROOT.z]] as const).map(([x, y, z]) => [(x - at[0]) / 0.66, (y - at[1]) / 0.66, (z - at[2]) / 0.66] as [number, number, number])]); two.g.scale.setScalar(0.66); two.g.position.set(...at); group.add(two.g);
  // Long leaves, folded along the middle: they start close together and bend away from each other.
  const blade = (seed: number, x: number, z: number, h: number, lean: number, w: number, turn: number, front = 0) => { const r = rnd(seed), p = r() * 6, g = keep(sheet(50, 8, (u, v) => { const s = v * 2 - 1, W = w * pow(1 - u, 0.42) * (0.75 + 0.5 * u), t = turn * u; return [ROOT.x + x + lean * pow(u, 1.9) + W * s * cos(t) + 0.03 * sin(u * 4 + p), ROOT.y - 0.3 + h * u - abs(lean) * 0.4 * pow(u, 3), ROOT.z + z + front * u * u + W * s * sin(t) - 0.3 * W * s * s + 0.1 * sin(u * 3 + p)]; }, (u, v) => mixc(mixc(col("#2f6b3c"), col("#6fa04a"), u), col("#9fc06a"), 0.25 * cos((v * 2 - 1) * 14) ** 2 * 0.6))), o = new THREE.Mesh(g, greenMat); o.castShadow = o.receiveShadow = true; group.add(o); };
  blade(5, -0.3, 0.12, 4.2, -1.5, 0.16, 0.7); blade(17, -0.12, -0.24, 4.9, -0.5, 0.15, -0.5); blade(29, 0.34, 0.1, 4, 1.75, 0.16, -0.8, 0.3); blade(41, 0.2, -0.26, 5, 0.75, 0.15, 0.6); blade(53, 0.02, 0.3, 2.7, 0.62, 0.14, 0.4, 0.6);
  return { group, head: one.h, side: two.h, dispose: () => trash.forEach((x) => x.dispose()) };
}
