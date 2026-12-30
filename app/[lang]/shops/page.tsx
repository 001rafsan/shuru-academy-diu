import { ShopsPage } from "@/components/shop/ShopPages";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/shops", ["Student shops", "ছাত্রদের দোকান"]);
export default function Page() { return <ShopsPage />; }
