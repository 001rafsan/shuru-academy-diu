import { notFound } from "next/navigation";
import { LessonView } from "@/components/learn/LessonView";
import { lesson, lessonHref, lessons } from "@/lib/courses";
import { isLang, say } from "@/lib/i18n";
import { meta } from "@/lib/meta";
type P = { params: Promise<{ lang: string; course: string; lesson: string }> };
export const generateStaticParams = () => lessons.map(({ c, l }) => ({ course: c.slug, lesson: l.slug })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, x = lesson(p.course, p.lesson), lang = isLang(p.lang); return x ? meta(lang, lessonHref(x.c, x.l), `${say(lang, x.l.title)}, ${x.c.code}`, x.l.promise) : {}; }
export default async function Page({ params }: P) { const p = await params; if (!lesson(p.course, p.lesson)) notFound(); return <LessonView c={p.course} l={p.lesson} />; }
