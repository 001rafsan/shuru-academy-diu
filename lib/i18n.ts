import { ui } from "./bn/ui";
export type Lang = "en" | "bn";
export const langs: Lang[] = ["en", "bn"];
export const isLang = (s: string): Lang => (s === "bn" ? "bn" : "en");
/** A piece of content in both languages: [English, Bangla]. A plain string is the same in both. */
export type B = [string, string] | string;
export const say = (lang: Lang, b: B) => (typeof b === "string" ? b : b[lang === "bn" ? 1 : 0]);
/** The same page in one language: English without a prefix, Bangla under /bn. */
export const local = (lang: Lang, href: string) => (lang === "bn" && href.startsWith("/") ? ("/bn" + href).replace(/^\/bn\/(?=$|[?#])/, "/bn") : href);
/** The address without its language, whatever the browser or the server calls it. */
export const bare = (path: string) => path.replace(/^\/(en|bn)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
const D = "০১২৩৪৫৬৭৮৯";
export const digits = (lang: Lang, s: string | number) => (lang === "bn" ? String(s).replace(/\d/g, (d) => D[+d]) : String(s));
export const money = (lang: Lang, n: number) => "৳" + digits(lang, n.toLocaleString("en-IN"));
export const clock = (lang: Lang, s: number) => digits(lang, `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);
export type T = (s: string, v?: Record<string, string | number>) => string;
/** Looks a sentence of the interface up by its English text. {name} parts are filled in, numbers in the digits of the language. */
export const tr = (lang: Lang): T => (s, v) => { let o = lang === "bn" ? ui[s] ?? s : s; if (v) for (const k in v) o = o.replaceAll(`{${k}}`, digits(lang, v[k])); return o; };
