import { notFound } from "next/navigation";
import { ShopPage } from "@/components/shop/ShopPages";
import { isLang } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { shop, shops } from "@/lib/shops";
type P = { params: Promise<{ lang: string; shop: string }> };
export const generateStaticParams = () => shops.map((s) => ({ shop: s.slug })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, x = shop(p.shop); return x ? meta(isLang(p.lang), `/shops/${x.slug}`, x.name, x.about) : {}; }
export default async function Page({ params }: P) { const { shop: x } = await params; if (!shop(x)) notFound(); return <ShopPage slug={x} />; }
