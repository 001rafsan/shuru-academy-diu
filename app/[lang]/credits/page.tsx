import { CreditsPage } from "@/components/site/Pages";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/credits", ["Picture credits", "ছবির কৃতজ্ঞতা"]);
export default function Page() { return <CreditsPage />; }
