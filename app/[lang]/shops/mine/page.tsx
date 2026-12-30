import { MinePage } from "@/components/shop/ShopPages";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/shops/mine", ["My shop", "আমার দোকান"]);
export default function Page() { return <MinePage />; }
