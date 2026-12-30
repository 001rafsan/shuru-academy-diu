"use client";
import { money } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { shops } from "@/lib/shops";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Title } from "../ui/Title";
/** Who sells here, what they sell and from what price */
export function Sellers() {
  const { lang, s } = useLang();
  return (
    <section className="wrap pt-12 lg:pt-16"><div className="grid gap-x-12 gap-y-6 lg:grid-cols-[17rem_1fr]">
      <Title size="title-md" className="lg:pt-3" bold={s(["Who sells here,", "এখানে কারা বেচে,"])} thin={s(["and what", "আর কী বেচে"])} />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-4">{shops.map((x) => <li key={x.slug}><A href={`/shops/${x.slug}`} className="item flex items-center gap-3 rounded-2xl py-2 pr-2 hover:bg-mist"><img src={photo(x.products[0].photo)} alt="" width={56} height={56} className="tile h-14 w-14 flex-none rounded-[15px] object-contain p-1" /><span className="min-w-0 leading-snug"><b className="block text-[16px]">{s(x.name)}</b><span className="block text-[14px] text-muted">{s(["{n} things, from {m}", "{n}টা জিনিস, {m} থেকে"], { n: x.products.length, m: money(lang, Math.min(...x.products.map((p) => p.price))) })}</span></span></A></li>)}</ul>
    </div></section>
  );
}
