import { SellPage } from "@/components/shop/Sell";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/sell", ["Open your shop", "দোকান খুলুন"]);
export default function Page() { return <SellPage />; }
