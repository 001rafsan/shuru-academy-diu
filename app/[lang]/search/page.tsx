import { SearchPage } from "@/components/site/Pages";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/search", ["Search", "খুঁজুন"]);
export default function Page() { return <SearchPage />; }
