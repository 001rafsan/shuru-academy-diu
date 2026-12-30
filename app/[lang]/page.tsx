import { Home } from "@/components/home/Home";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/", null);
export default function Page() { return <Home />; }
