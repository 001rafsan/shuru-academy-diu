import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Footer } from "@/components/site/Footer";
import { Shell } from "@/components/site/Shell";
import { LangProvider } from "@/components/ui/Lang";
import { isLang, langs, say } from "@/lib/i18n";
import type { LangProps } from "@/lib/meta";
import { site } from "@/lib/site";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = isLang((await params).lang), name = lang === "bn" ? site.bn : site.name;
  return { metadataBase: new URL(site.url), title: { default: `${name}: ${say(lang, ["free CSE lessons and student shops", "ফ্রি CSE লেসন আর ছাত্রদের দোকান"])}`, template: `%s | ${name}` }, description: say(lang, ["Animated lessons, worked examples and PDF notes for the first semester of CSE, free. And the shops of the students who go there.", "CSE-এর প্রথম সেমিস্টারের অ্যানিমেশন লেসন, করা অঙ্ক আর পিডিএফ নোট, একদম ফ্রি। সাথে ছাত্রছাত্রীদের দোকান।"]), ...(site.demo ? { robots: { index: false, follow: false } } : {}), openGraph: { type: "website", siteName: name, locale: lang === "bn" ? "bn_BD" : "en_GB" } };
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1f66b8" };
export default async function Layout({ children, params }: LangProps & { children: React.ReactNode }) {
  const lang = isLang((await params).lang);
  return <html lang={lang}><body><LangProvider lang={lang}><Shell>{children}</Shell><Footer /></LangProvider></body></html>;
}
