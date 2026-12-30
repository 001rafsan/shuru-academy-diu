import type { ReactNode } from "react";
import type { B } from "@/lib/i18n";
import type { Course } from "@/lib/courses";
/** Drawing tools for the lesson animations. A scene is a plain function of the second `t`, so it can be paused, pulled back and printed.
 *  The canvas is 960 x 540. Small text is 26 or larger, because the picture is often shown on a phone. */
export type SceneProps = { t: number; c: Course["tone"]; s: (b: B) => string };
export type Scene = (p: SceneProps) => ReactNode;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** 0 before second a, 1 after a + d, soft in between */
export const at = (t: number, a: number, d = 0.7) => io(clamp((t - a) / d));
/** 1 between the seconds a and b */
export const during = (t: number, a: number, b: number, d = 0.5) => Math.min(at(t, a, d), 1 - at(t, b, d));
/** Follows stops [second, value]: at each second it leaves for that value and takes d seconds */
export const track = (t: number, stops: [number, number][], d = 0.9) => stops.slice(1).reduce((v, [a, x]) => mix(v, x, at(t, a, d)), stops[0][1]);
/** The last value whose second has passed */
export const pickAt = <V,>(t: number, stops: [number, V][]): V => stops.reduce((v, [a, x]) => (t >= a ? x : v), stops[0][1]);
/** Two decimals are enough for a drawing, and keep server and browser in step */
export const r2 = (n: number) => Math.round(n * 100) / 100;

type TProps = { x: number; y: number; size?: number; w?: number; fill?: string; o?: number; a?: "start" | "middle" | "end"; children: ReactNode; mono?: boolean };
/** Text whose y is the middle of the line */
export const T = ({ x, y, size = 32, w = 650, fill = "currentColor", o = 1, a = "middle", children, mono }: TProps) =>
  o <= 0.01 ? null : <text x={r2(x)} y={r2(y)} dy=".35em" fontSize={r2(size)} fontWeight={w} fill={fill} opacity={r2(o)} textAnchor={a} style={mono ? { fontVariantNumeric: "tabular-nums" } : undefined}>{children}</text>;
type BProps = { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; sw?: number; o?: number; dash?: string };
/** Box given by its middle */
export const Box = ({ x, y, w, h, r = 18, fill = "none", stroke, sw = 4, o = 1, dash }: BProps) => (o <= 0.01 || w <= 0 || h <= 0 ? null : <rect x={r2(x - w / 2)} y={r2(y - h / 2)} width={r2(w)} height={r2(h)} rx={r} fill={fill} stroke={stroke} strokeWidth={stroke ? sw : undefined} strokeDasharray={dash} opacity={r2(o)} />);
export const Dot = ({ x, y, r, fill, o = 1, stroke, sw = 4 }: { x: number; y: number; r: number; fill?: string; o?: number; stroke?: string; sw?: number }) => (o <= 0.01 || r <= 0 ? null : <circle cx={r2(x)} cy={r2(y)} r={r2(r)} fill={fill ?? "none"} stroke={stroke} strokeWidth={stroke ? sw : undefined} opacity={r2(o)} />);
/** A line that draws itself: k from 0 to 1 */
export const Line = ({ p, k = 1, stroke = "currentColor", sw = 5, o = 1, head, dash }: { p: [number, number, number, number]; k?: number; stroke?: string; sw?: number; o?: number; head?: boolean; dash?: string }) => {
  if (k <= 0.01 || o <= 0.01) return null;
  const [x1, y1, x2, y2] = p, x = mix(x1, x2, k), y = mix(y1, y2, k), g = Math.atan2(y2 - y1, x2 - x1), q = sw * 3;
  return <g opacity={r2(o)} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${r2(x1)} ${r2(y1)}L${r2(x)} ${r2(y)}`} strokeDasharray={dash} />{head && <path d={`M${r2(x - q * Math.cos(g - 0.6))} ${r2(y - q * Math.sin(g - 0.6))}L${r2(x)} ${r2(y)}L${r2(x - q * Math.cos(g + 0.6))} ${r2(y - q * Math.sin(g + 0.6))}`} />}</g>;
};
/** A round token with a value that travels */
export const Coin = ({ x, y, r = 30, fill, ink, o = 1, children, size }: { x: number; y: number; r?: number; fill: string; ink: string; o?: number; children: ReactNode; size?: number }) => (o <= 0.01 ? null : <g opacity={r2(o)}><circle cx={r2(x)} cy={r2(y)} r={r} fill={fill} /><T x={x} y={y} size={size ?? r * 1.05} w={750} fill={ink}>{children}</T></g>);
export const G = ({ o = 1, x = 0, y = 0, k = 1, children }: { o?: number; x?: number; y?: number; k?: number; children: ReactNode }) => (o <= 0.01 ? null : <g opacity={r2(o)} transform={x || y || k !== 1 ? `translate(${r2(x)} ${r2(y)}) scale(${r2(k)})` : undefined}>{children}</g>);
