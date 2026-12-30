"use client";
import { courses } from "@/lib/courses";
import type { B } from "@/lib/i18n";
import { shops } from "@/lib/shops";
import { site } from "@/lib/site";
import { A } from "../ui/A";
import { useLang } from "../ui/Lang";
import { Logo } from "./Logo";
export function Footer() {
  const { s } = useLang(), cols: [B, [B, string][]][] = [
    [["Learn", "শিখুন"], [...courses.map((c) => [c.name, `/courses/${c.slug}`] as [B, string]), [["PDF notes", "পিডিএফ নোট"], "/notes"]]],
    [["Shops", "দোকান"], shops.map((x) => [x.name, `/shops/${x.slug}`] as [B, string])],
    [["Sell and more", "বিক্রি ও অন্যান্য"], [[["Open a shop", "দোকান খুলুন"], "/sell"], [["All products", "সব প্রোডাক্ট"], "/products"], [["Cart", "কার্ট"], "/cart"], [["Picture credits", "ছবির কৃতজ্ঞতা"], "/credits"]]],
  ];
  return (
    <footer className="sky-deep mt-14 rounded-t-[32px] pb-28 pt-14 text-white lg:mt-20 lg:rounded-t-[44px] lg:pb-10 lg:pt-20"><div className="wrap">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]"><div><Logo size={62} /><p className="mt-5 max-w-[25em] text-[17px] text-white/80">{s(["The first semester of CSE for free, next to the shops of the students who go there.", "CSE-এর প্রথম সেমিস্টার ফ্রিতে, পাশেই ছাত্রছাত্রীদের দোকান।"])}</p></div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">{cols.map(([h, l]) => <div key={s(h)}><h2 className="mb-3 text-[17px] tracking-normal">{s(h)}</h2><ul>{l.map(([x, href]) => <li key={href}><A href={href} className="inline-block py-[6px] text-[15.5px] text-white/80 underline-offset-4 hover:text-white hover:underline">{s(x)}</A></li>)}</ul></div>)}</div></div>
      <p className="mt-12 max-w-[62em] border-t border-white/20 pt-6 text-[14.5px] leading-relaxed text-white/75">{s(["Made by students, for students. This is not an official website of Daffodil International University. Lessons follow the usual topics of these courses, so check them against your own course outline.", "ছাত্রদের বানানো, ছাত্রদের জন্য। এটা ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির অফিশিয়াল ওয়েবসাইট নয়। লেসনগুলো এই কোর্সের সাধারণ টপিক ধরে বানানো, তাই নিজের কোর্স আউটলাইনের সাথে মিলিয়ে নিন।"])}{site.demo && " " + s(["The shops, prices and orders here are samples.", "এখানকার দোকান, দাম আর অর্ডার সব নমুনা।"])}</p>
    </div></footer>
  );
}
