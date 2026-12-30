"use client";
import { useSyncExternalStore } from "react";
import { shop as sample, type Icon, type Product, type Shop } from "./shops";
import type { Kind } from "./site";
/** Cart, finished lessons and the visitor's own shop. All of it stays in this browser: there is no server yet (see README). */
export type Line = { shop: string; product: string; pick?: string; qty: number };
export type Mine = { name: string; kind: Kind; icon: Icon; color: string; line: string; about: string; /** show it on the home page */ home: boolean; products: Product[] };
type State = { cart: Line[]; done: string[]; mine: Mine | null; note: { id: number; text: string } | null; ready: boolean };
const KEY = "shuru-1", start: State = { cart: [], done: [], mine: null, note: null, ready: false };
let state = start; const subs = new Set<() => void>();
const tell = () => subs.forEach((f) => f());
/** Returns false when the browser has no room left for it. */
export const set = (p: Partial<State>) => {
  const next = { ...state, ...p };
  try { localStorage.setItem(KEY, JSON.stringify({ cart: next.cart, done: next.done, mine: next.mine })); } catch { if (p.mine) return false; }
  state = next; tell(); return true;
};
export const get = () => state;
export const load = () => {
  if (state.ready) return;
  let s: Partial<State> = {}; try { s = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch {}
  const mine = s.mine && typeof s.mine.name === "string" && Array.isArray(s.mine.products) ? s.mine : null;
  state = { ...start, mine, done: Array.isArray(s.done) ? s.done.filter((x) => typeof x === "string") : [], ready: true };
  state.cart = Array.isArray(s.cart) ? s.cart.filter((l) => l && find(l)).map((l) => ({ ...l, qty: Math.min(20, Math.max(1, Math.round(+l.qty) || 1)) })) : [];
  tell();
};
export const useStore = <T,>(f: (s: State) => T): T => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => f(state), () => f(start));

export const MINE = "mine";
/** The visitor's own shop in the same shape as the others */
export const asShop = (m: Mine): Shop => ({ slug: MINE, name: m.name, kind: m.kind, icon: m.icon, color: m.color, line: m.line, about: m.about, products: m.products });
export const anyShop = (slug: string, mine = state.mine) => (slug === MINE ? (mine ? asShop(mine) : undefined) : sample(slug));
export function find(l: Pick<Line, "shop" | "product">) { const s = anyShop(l.shop), p = s?.products.find((x) => x.slug === l.product); return s && p ? { s, p } : undefined; }

let n = 0;
/** A short message at the bottom of the screen */
export const toast = (text: string) => { const id = ++n; state = { ...state, note: { id, text } }; tell(); setTimeout(() => { if (state.note?.id === id) { state = { ...state, note: null }; tell(); } }, 3000); };
const same = (a: Line, b: Line) => a.shop === b.shop && a.product === b.product && (a.pick ?? "") === (b.pick ?? "");
export const add = (l: Line) => { const old = state.cart.find((x) => same(x, l)); set({ cart: old ? state.cart.map((x) => (x === old ? { ...x, qty: Math.min(20, x.qty + l.qty) } : x)) : [...state.cart, l] }); };
export const setQty = (l: Line, qty: number) => set({ cart: qty < 1 ? state.cart.filter((x) => !same(x, l)) : state.cart.map((x) => (same(x, l) ? { ...x, qty: Math.min(20, qty) } : x)) });
export const toggleDone = (id: string) => set({ done: state.done.includes(id) ? state.done.filter((x) => x !== id) : [...state.done, id] });
export const count = (s: State) => s.cart.reduce((a, l) => a + l.qty, 0);
