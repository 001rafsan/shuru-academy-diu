import type { Metadata } from "next";
import { isLang, local, say, type B, type Lang } from "./i18n";
/** Title, description and the address of the same page in the other language */
export const meta = (lang: Lang, path: string, title: B | null, description?: B): Metadata => ({ ...(title ? { title: say(lang, title) } : {}), ...(description ? { description: say(lang, description) } : {}), alternates: { canonical: local(lang, path), languages: { en: path, bn: local("bn", path), "x-default": path } } });
export type LangProps = { params: Promise<{ lang: string }> };
export const pageMeta = (path: string, title: B | null, description?: B) => async ({ params }: LangProps): Promise<Metadata> => meta(isLang((await params).lang), path, title, description);
