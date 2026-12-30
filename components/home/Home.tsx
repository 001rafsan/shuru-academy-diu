"use client";
import { homeShops } from "@/lib/shops";
import { asShop, useStore } from "@/lib/store";
import { ShopRow } from "../shop/ShopRow";
import { LessonBanner, MoreShops, NotesBanner, OpenShop } from "./Banners";
import { Courses } from "./Courses";
import { Hero } from "./Hero";
import { Sellers } from "./Sellers";
/** Courses first, then shop rows and course banners by turns, the way they come in the brief */
export function Home() {
  const mine = useStore((x) => x.mine), [a, b, c, d, e] = homeShops;
  return <><Hero /><Sellers /><Courses /><ShopRow s={a} /><LessonBanner c="mat-101" l="derivative-as-slope" /><ShopRow s={b} flip /><ShopRow s={c} /><NotesBanner /><ShopRow s={d} flip />{e && <ShopRow s={e} />}{mine?.home && mine.products.length > 0 && <ShopRow s={asShop(mine)} flip />}<OpenShop /><MoreShops /></>;
}
