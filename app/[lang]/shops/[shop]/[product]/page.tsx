import { notFound } from "next/navigation";
import { ProductPage } from "@/components/shop/ShopPages";
import { isLang } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { product, productHref, products } from "@/lib/shops";
type P = { params: Promise<{ lang: string; shop: string; product: string }> };
export const generateStaticParams = () => products.map((x) => ({ shop: x.s.slug, product: x.p.slug })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, x = product(p.shop, p.product); return x ? meta(isLang(p.lang), productHref(x.s, x.p), x.p.name, x.p.about) : {}; }
export default async function Page({ params }: P) { const p = await params; if (!product(p.shop, p.product)) notFound(); return <ProductPage shop={p.shop} product={p.product} />; }
