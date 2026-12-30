import { notFound } from "next/navigation";
import { NotePage } from "@/components/learn/Notes";
import { course, courses, lessons } from "@/lib/courses";
import { isLang, say, type B } from "@/lib/i18n";
import { meta } from "@/lib/meta";
type P = { params: Promise<{ lang: string; note: string }> };
const name = (n: string): B | undefined => lessons.find((x) => x.l.slug === n)?.l.title ?? course(n)?.name;
export const generateStaticParams = () => [...lessons.map((x) => ({ note: x.l.slug })), ...courses.map((c) => ({ note: c.slug }))]; export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, n = name(p.note), lang = isLang(p.lang); return n ? meta(lang, `/notes/${p.note}`, `${say(lang, n)}, ${say(lang, ["note", "নোট"])}`) : {}; }
export default async function Page({ params }: P) { const { note } = await params; if (!name(note)) notFound(); return <NotePage slug={note} />; }
