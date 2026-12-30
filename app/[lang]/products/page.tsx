import { Products } from "@/components/shop/Products";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/products", ["All products", "সব প্রোডাক্ট"]);
export default function Page() { return <Products />; }
