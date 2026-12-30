"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { cx } from "@/lib/base";
import type { Shop } from "@/lib/shops";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Card } from "./Card";
import { Rail, type RailMove } from "./Rail";
import { ShopIcon } from "./ShopIcon";
/** One shop on the home page: its name, what it sells, and its products moving past. `flip` mirrors it and turns the direction around. */
export function ShopRow({ s: shop, flip }: { s: Shop; flip?: boolean }) {
  const { s } = useLang(), move = useRef<RailMove>(null), name = s(shop.name), few = shop.products.length < 4;
  return (
    <section id={shop.slug} className="overflow-hidden py-9 lg:py-12" aria-label={name}>
      <div className={cx("wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5", flip && "sm:flex-row-reverse")}>
        <div className={cx("flex items-center gap-4", flip && "sm:flex-row-reverse sm:text-right")}><ShopIcon s={shop} size={60} className="max-sm:!h-[52px] max-sm:!w-[52px]" /><div><h2 className="title-lg">{name}</h2><p className="mt-1 text-[16px] text-muted sm:text-[17px]">{s(shop.line)}</p></div></div>
        <div className={cx("flex items-center gap-2", flip && "sm:flex-row-reverse")}>
          <A href={`/shops/${shop.slug}`} className="btn btn-ink capsule">{s(["Visit the shop", "দোকানে যান"])}</A>
          {!few && <span className="flex gap-2"><button type="button" className="round round-line !h-[50px] !w-[50px]" onClick={() => move.current?.by(-1)} aria-label={s(["Move left", "বাঁয়ে সরান"])}><ArrowLeft size={19} /></button><button type="button" className="round round-line !h-[50px] !w-[50px]" onClick={() => move.current?.by(1)} aria-label={s(["Move right", "ডানে সরান"])}><ArrowRight size={19} /></button></span>}
        </div>
      </div>
      <div className="mt-5">{few ? <ul className="wrap grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{shop.products.map((p) => <li key={p.slug}><Card s={shop} p={p} /></li>)}</ul>
        : <Rail label={name} dir={flip ? -1 : 1} move={move} render={(copy) => shop.products.map((p) => <li key={p.slug} className="w-[200px] flex-none pr-4 sm:w-[290px] sm:pr-6"><Card s={shop} p={p} still={copy} /></li>)} />}</div>
    </section>
  );
}
