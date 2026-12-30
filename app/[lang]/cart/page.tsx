import { CartPage } from "@/components/shop/CartPage";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/cart", ["Cart", "কার্ট"]);
export default function Page() { return <CartPage />; }
