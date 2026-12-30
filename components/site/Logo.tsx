"use client";
import { site } from "@/lib/site";
import { cx } from "@/lib/base";
import { useLang } from "../ui/Lang";
/** Six petals and a cup */
export const Mark = ({ size = 32, className }: { size?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M20 21C15.4 15.4 15.2 7.4 20 1.6C24.8 7.4 24.6 15.4 20 21Z" transform={`rotate(${a} 20 20)`} fill="#ffcb2e" />)}<circle cx="20" cy="20" r="6.6" fill="#f58a12" /><circle cx="20" cy="20" r="2.9" fill="#0c1730" /></svg>;
/** The first word large, the rest small below it */
export function Logo({ className, size = 34 }: { className?: string; size?: number }) { const { lang } = useLang(), [a, ...b] = (lang === "bn" ? site.bn : site.name).split(" "); return <span className={cx("inline-flex items-center gap-2.5", className)}><Mark size={size} /><span className="flex flex-col leading-none"><b className={cx("font-bold tracking-[-.05em]", lang === "bn" && "tracking-normal")} style={{ fontSize: size * 0.62 }}>{a}</b><span className="whitespace-nowrap font-medium" style={{ fontSize: Math.max(11.5, size * 0.33), marginTop: size * 0.07 }}>{b.join(" ")}</span></span></span>; }
