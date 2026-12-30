import { notFound } from "next/navigation";
import { CoursePage } from "@/components/learn/CourseViews";
import { course, courses } from "@/lib/courses";
import { isLang, say } from "@/lib/i18n";
import { meta } from "@/lib/meta";
type P = { params: Promise<{ lang: string; course: string }> };
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { const p = await params, c = course(p.course), lang = isLang(p.lang); return c ? meta(lang, `/courses/${c.slug}`, `${c.code} ${say(lang, c.name)}`, c.about) : {}; }
export default async function Page({ params }: P) { const { course: c } = await params; if (!course(c)) notFound(); return <CoursePage slug={c} />; }
