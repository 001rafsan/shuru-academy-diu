import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots { return site.demo ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/shops/mine", "/lost"] }, sitemap: `${site.url}/sitemap.xml` }; }
