import { notFound } from "next/navigation";
import { LostPage } from "@/components/site/Pages";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/lost", ["Page not found", "পাতা পাওয়া যায়নি"]);
/** Every address that does not exist ends here. /lost itself is a real page, so GitHub Pages can use it as its 404 (scripts/pages.mjs). */
export const generateStaticParams = () => [{ rest: ["lost"] }];
export default async function Page({ params }: { params: Promise<{ rest: string[] }> }) { if ((await params).rest.join("/") !== "lost") notFound(); return <LostPage />; }
