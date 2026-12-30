import { Amphora, BookOpen, Camera, Coffee, Flower2, Gift, NotebookPen, Plug, Shirt, Sprout, Trophy, Utensils, type LucideIcon } from "lucide-react";
import { cx } from "@/lib/base";
import type { Icon, Shop } from "@/lib/shops";
export const icons: Record<Icon, LucideIcon> = { plug: Plug, shirt: Shirt, notebook: NotebookPen, coffee: Coffee, sprout: Sprout, vase: Amphora, trophy: Trophy, flower: Flower2, book: BookOpen, gift: Gift, camera: Camera, utensils: Utensils };
/** The sign of a shop: its icon on its colour */
export function ShopIcon({ s, size = 48, className }: { s: Pick<Shop, "icon" | "color">; size?: number; className?: string }) { const I = icons[s.icon] ?? Gift; return <span className={cx("grid flex-none place-items-center text-white", className)} style={{ background: s.color, width: size, height: size, borderRadius: size * 0.3 }} aria-hidden="true"><I size={size * 0.5} strokeWidth={2} /></span>; }
