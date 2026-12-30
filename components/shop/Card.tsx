"use client";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { cx } from "@/lib/base";
import { local, money } from "@/lib/i18n";
import { photo } from "@/lib/photo";
import { productHref, type Product, type Shop } from "@/lib/shops";
import { add, MINE, toast } from "@/lib/store";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
export const hrefOf = (s: Pick<Shop, "slug">, p: Pick<Product, "slug">) => (s.slug === MINE ? `/shops/mine?p=${p.slug}` : productHref(s, p));
/** Product card: the picture without a frame, the name in the middle, the price in red. `still` is for the copies in a moving row. */
export function Card({ s: shop, p, still, className, from }: { s: Shop; p: Product; still?: boolean; className?: string; /** also say which shop it is from */ from?: boolean }) {
  const { lang, s } = useLang(), go = useRouter(), href = hrefOf(shop, p), name = s(p.name);
  return (
    <article className={cx("item relative", className)}>
      <A href={href} className="block rounded-[22px] text-center" draggable={false} tabIndex={still ? -1 : undefined}>
        <span className="block aspect-square p-[6%]"><img src={photo(p.photo)} alt="" width={640} height={640} loading="lazy" decoding="async" draggable={false} className="pic h-full w-full object-contain" /></span>
        <h3 className="two mx-auto max-w-[15.5em] px-1 pt-1 text-[14.5px] font-medium leading-[1.38] tracking-[-.01em] sm:text-[15.5px]">{name}</h3>
        <p className="num mt-1.5 flex items-baseline justify-center gap-2"><b className="text-[15.5px] font-semibold text-sale sm:text-[16.5px]">{money(lang, p.price)}</b>{p.was && <s className="text-[13.5px] text-[#64738a]">{money(lang, p.was)}</s>}</p>
        {from && <p className="mt-0.5 pb-1 text-[13.5px] text-muted">{s(shop.name)}</p>}
      </A>
      <button type="button" tabIndex={still ? -1 : undefined} aria-label={s(["Add {name} to the cart", "{name} কার্টে রাখুন"], { name })} onClick={() => { if (p.pick) return go.push(local(lang, href)); add({ shop: shop.slug, product: p.slug, qty: 1 }); toast(s(["{name} is in the cart", "{name} কার্টে রাখা হলো"], { name })); }}
        className="absolute right-[6%] top-[5%] grid h-11 w-11 place-items-center rounded-full bg-sun text-ink transition-[background-color,color,opacity,transform] hover:bg-ink hover:text-white focus-visible:opacity-100 [@media(hover:hover)]:translate-y-1.5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:[.item:hover_&]:translate-y-0 [@media(hover:hover)]:[.item:hover_&]:opacity-100"><Plus size={20} /></button>
    </article>
  );
}
