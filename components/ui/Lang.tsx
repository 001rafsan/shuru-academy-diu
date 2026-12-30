"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { bare, digits, say, tr, type B, type Lang, type T } from "@/lib/i18n";
type S = (b: B, v?: Record<string, string | number>) => string;
const make = (lang: Lang): { lang: Lang; t: T; s: S } => ({ lang, t: tr(lang), s: (b, v) => { let o = say(lang, b); if (v) for (const k in v) o = o.replaceAll(`{${k}}`, digits(lang, v[k])); return o; } });
const Ctx = createContext(make("en"));
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) { const v = useMemo(() => make(lang), [lang]); return <Ctx.Provider value={v}>{children}</Ctx.Provider>; }
/** The language of the page. `s(["English", "Bangla"], { n })` picks the right text and fills in {n}. */
export const useLang = () => useContext(Ctx);
/** The address without its language prefix. */
export const usePath = () => bare(usePathname());
