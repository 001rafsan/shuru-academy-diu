import { courses, lessonHref, type Course, type Lesson } from "./courses";
import { say, type B, type Lang } from "./i18n";
import { productHref, shops, type Product, type Shop } from "./shops";
import { kinds } from "./site";
/** Search over lessons, products, shops and pages, in English, Bangla and Banglish, with small spelling mistakes allowed.
 *  It runs in the browser on data the site already has, so nothing is sent anywhere.
 *  A word finds nothing it should: add it to a line in SAME, or to `words` of the lesson or product. */
export type Hit =
  | { type: "lesson"; c: Course; l: Lesson; href: string }
  | { type: "product"; s: Shop; p: Product; href: string }
  | { type: "shop"; s: Shop; href: string }
  | { type: "page"; name: B; line: B; href: string };

const pages: [B, B, string, string][] = [
  [["All courses", "সব কোর্স"], ["Four courses of the first semester", "প্রথম সেমিস্টারের চারটা কোর্স"], "/courses", "course courses lesson class semester fall cse free kors class video কোর্স ক্লাস"],
  [["PDF notes", "পিডিএফ নোট"], ["One sheet for every topic, to print or keep", "প্রতিটা টপিকের এক পাতা, ছাপুন বা রাখুন"], "/notes", "pdf note notes sheet print download handnote নোট পিডিএফ"],
  [["All products", "সব প্রোডাক্ট"], ["Everything that is sold here", "এখানে যা যা বিক্রি হয়"], "/products", "product products buy kena ponno পণ্য প্রোডাক্ট"],
  [["All shops", "সব দোকান"], ["Everyone who sells here", "এখানে যারা বিক্রি করে"], "/shops", "shop shops store dokan market দোকান"],
  [["Open your own shop", "নিজের দোকান খুলুন"], ["Name it, add products, choose the home page", "নাম দিন, প্রোডাক্ট তুলুন, হোম পেজ বেছে নিন"], "/sell", "sell seller open create business entrepreneur upload dokan khulte bikri uddokta বিক্রি উদ্যোক্তা"],
  [["Cart", "কার্ট"], ["What you have picked", "যা যা বেছেছেন"], "/cart", "cart bag basket checkout order কার্ট অর্ডার"],
  [["Picture credits", "ছবির কৃতজ্ঞতা"], ["Who took the product pictures", "প্রোডাক্টের ছবি কারা তুলেছেন"], "/credits", "credits photo licence কৃতজ্ঞতা"],
];
/** Each line: words that find the same things. Words after > are found too, but do not lead back. */
const SAME = [
  "calculator calculater calculetor hisab ক্যালকুলেটর", "math maths mathematics onko gonit ganit অঙ্ক গণিত ম্যাথ", "english ingreji ingrezi ইংরেজি ইংলিশ", "biology bio jibbiggan জীববিজ্ঞান", "chemistry rosayon রসায়ন",
  "computer kompiutar kompyutar কম্পিউটার pc", "binary bainari বাইনারি", "number numbers songkha songkhya সংখ্যা", "derivative derivatives differentiation differentiate ontorok ডেরিভেটিভ অন্তরক", "integral integration integrate jogoj ইন্টিগ্রাল ইন্টিগ্রেশন যোগজ", "limit limits লিমিট",
  "gate gates logic গেট লজিক", "flowchart flow ফ্লোচার্ট algorithm", "tense tenses kal টেন্স", "sentence sentences bakko বাক্য", "paragraph onucched প্যারাগ্রাফ অনুচ্ছেদ", "presentation speech bokta introduction প্রেজেন্টেশন",
  "headphone headphones headset hedfon hedphone earphone earbuds হেডফোন ইয়ারবাড", "mouse maus মাউস", "keyboard kibord keybord কীবোর্ড কিবোর্ড", "charger power bank চার্জার পাওয়ার", "pendrive drive flash পেনড্রাইভ", "speaker speker sound স্পিকার",
  "shirt shart jama শার্ট জামা", "jeans pant pants trouser জিন্স প্যান্ট", "shoe shoes juta sneakers keds জুতা", "sock socks moja মোজা", "bag bags backpack rucksack beg ব্যাগ", "wallet moneybag manibag purse মানিব্যাগ", "clothes dress poshak kapor পোশাক কাপড়",
  "notebook khata copy note খাতা নোটবুক", "pen pens kolom kalam কলম", "pencil pensil পেন্সিল", "tea cha chai চা", "samosa somucha samucha shingara singara সমুচা সিঙ্গারা", "snack snacks food khabar nasta nashta খাবার নাশতা", "sweet mishti laddu মিষ্টি লাড্ডু", "biscuit cookie cookies বিস্কুট কুকি",
  "plant plants gach tree গাছ", "pot tob টব", "mug cup kap মগ কাপ", "gift upohar উপহার > hari mug perfume", "cricket kriket ক্রিকেট", "ball bol বল", "sports khela খেলা", "perfume scent attar ator আতর পারফিউম সুগন্ধি", "soap saban shaban সাবান", "fan pakha পাখা",
  "gadget gadgets gejet গ্যাজেট", "handmade hater kaj হাতে", "free ফ্রি", "video animation ভিডিও অ্যানিমেশন", "shop store dokan দোকান", "red lal লাল", "blue nil নীল", "black kalo কালো", "white shada sada সাদা", "orange komola কমলা", "yellow holud হলুদ",
];
const split = (s: string) => s.toLowerCase().normalize("NFC").replace(/\be-/g, "e").split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
const same = new Map<string, Set<string>>();
for (const line of SAME) { const [group, further = []] = line.split(">").map(split); for (const w of group) same.set(w, new Set([...(same.get(w) ?? []), ...group.filter((g) => g !== w), ...further])); }
const NOISE = new Set("a an and the for of to in on with my me i is it how do need want show please er ta ti jonno diye kivabe kemne chai lagbe ki এর টা জন্য কি চাই".split(" "));

type Doc = { hit: Hit; f: [number, string[]][] };
const both = (b?: B) => (!b ? "" : typeof b === "string" ? b : b.join(" "));
const kindName = (k: string) => both(kinds.find((x) => x.id === k)?.name);
const lessonDocs: Doc[] = courses.flatMap((c) => c.lessons.map((l) => ({ hit: { type: "lesson" as const, c, l, href: lessonHref(c, l) }, f: [[10, split(both(l.title))], [8, split(l.words)], [5, split(`${c.code} ${c.code.replace(" ", "")} ${both(c.name)} lesson free`)], [3, split(both(l.promise))]] as Doc["f"] })));
const shopDocs = (all: Shop[]): Doc[] => all.flatMap((s) => [
  { hit: { type: "shop" as const, s, href: `/shops/${s.slug}` }, f: [[10, split(both(s.name))], [6, split(kindName(s.kind) + " shop")], [3, split(both(s.line))]] as Doc["f"] },
  ...s.products.map((p) => ({ hit: { type: "product" as const, s, p, href: productHref(s, p) }, f: [[10, split(both(p.name))], [8, split(p.words ?? "")], [4, split(`${kindName(s.kind)} ${both(s.name)}`)], [2, split(both(p.about))]] as Doc["f"] })),
]);
const pageDocs: Doc[] = pages.map(([name, line, href, words]) => ({ hit: { type: "page", name, line, href }, f: [[10, split(both(name))], [7, split(words)], [3, split(both(line))]] }));
const fixed: Doc[] = [...lessonDocs, ...shopDocs(shops), ...pageDocs];

/** At most `max` letters added, missing, swapped or wrong */
function near(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  let before: number[] = [], row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) { next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1); }
    before = row; row = next;
  }
  return row[b.length] <= max;
}
const slips = (w: string) => (w.length > 7 ? 2 : 1);
const hit = (w: string, q: string) => (w === q ? 1 : w.startsWith(q) ? 0.75 : q.length > 4 && w.includes(q) ? 0.4 : 0);
const best = (d: Doc, test: (w: string) => number) => { let top = 0; for (const [weight, words] of d.f) for (const w of words) top = Math.max(top, weight * test(w)); return top; };
export function search(q: string, own?: Shop | null): Hit[] {
  const docs = own ? [...fixed, ...shopDocs([own])] : fixed, all = split(q), useful = all.filter((w) => !NOISE.has(w));
  const terms = [...new Set(useful.length ? useful : all)].map((typed) => {
    const known = same.has(typed) || docs.some((d) => best(d, (w) => hit(w, typed)) > 0), meant = known || typed.length < 5 ? undefined : [...same.keys()].find((k) => near(k, typed, slips(typed))), word = meant ?? typed;
    return { word, others: same.get(word) ?? new Set<string>(), loose: !known && !meant && typed.length > 3 };
  });
  if (!terms.length) return [];
  const score = (d: Doc, t: (typeof terms)[number]) => t.loose ? best(d, (w) => (near(w, t.word, slips(t.word)) ? 0.5 : 0)) : Math.max(best(d, (w) => hit(w, t.word)), t.others.size ? 0.6 * best(d, (w) => (t.others.has(w) ? 1 : 0)) : 0);
  const run = (every: boolean) => docs.map((d) => { const s = terms.map((t) => score(d, t)); return { h: d.hit, n: (every ? s.every(Boolean) : s.some(Boolean)) ? s.reduce((a, b) => a + b, 0) : 0 }; }).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).map((x) => x.h);
  const full = run(true); return full.length || terms.length < 2 ? full : run(false);
}
export const hitName = (lang: Lang, h: Hit) => say(lang, h.type === "lesson" ? h.l.title : h.type === "product" ? h.p.name : h.type === "shop" ? h.s.name : h.name);
