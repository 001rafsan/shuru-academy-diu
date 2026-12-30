import { notFound } from "next/navigation";
import { Products } from "@/components/shop/Products";
import { isLang } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { kind, kinds, type Kind } from "@/lib/site";
type P = { params: Promise<{ lang: string; kind: string }> };
export const generateStaticParams = () => kinds.map((k) => ({ kind: k.id })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, k = kind(p.kind); return k ? meta(isLang(p.lang), `/products/${k.id}`, k.name, k.line) : {}; }
export default async function Page({ params }: P) { const k = kind((await params).kind); if (!k) notFound(); return <Products k={k.id as Kind} />; }
