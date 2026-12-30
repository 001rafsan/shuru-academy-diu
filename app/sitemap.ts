import type { MetadataRoute } from "next";
import { courses, lessonHref, lessons } from "@/lib/courses";
import { local } from "@/lib/i18n";
import { productHref, products, shops } from "@/lib/shops";
import { kinds, site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/courses", "/notes", "/products", "/shops", "/sell", "/credits", ...courses.map((c) => `/courses/${c.slug}`), ...lessons.map((x) => lessonHref(x.c, x.l)), ...lessons.map((x) => `/notes/${x.l.slug}`), ...kinds.map((k) => `/products/${k.id}`), ...shops.map((s) => `/shops/${s.slug}`), ...products.map((x) => productHref(x.s, x.p))].flatMap((p) => (["en", "bn"] as const).map((l) => ({ url: site.url + local(l, p) }))); }
