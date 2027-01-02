import type { B } from "./i18n";
/** Name, address and the switch between sample and real. Change the name here and it changes everywhere. */
export const site = {
  name: "Shuru Academy DIU",
  bn: "শুরু একাডেমি ডিআইইউ",
  url: process.env.NEXT_PUBLIC_SITE ?? "https://shuru.example",
  /** true: shops, prices and orders are samples, and search engines are asked to stay away */
  demo: true,
  /** Turns on the "Ask on WhatsApp" button on product pages. Digits only, with the country code. */
  whatsapp: "",
};
/** Sections of the shop in the menu, in this order. `pic` is a file in public/photos. */
export const kinds: { id: Kind; name: B; line: B; pic: string }[] = [
  { id: "gadgets", name: ["Gadgets", "গ্যাজেট"], line: ["Sound, keys, cables and power", "সাউন্ড, কীবোর্ড, কেবল আর পাওয়ার"], pic: "headphones" },
  { id: "clothes", name: ["Clothes", "পোশাক"], line: ["Shirts, shoes and bags for class", "ক্লাসের শার্ট, জুতা আর ব্যাগ"], pic: "maroonbag" },
  { id: "study", name: ["Study", "পড়ালেখা"], line: ["Calculators, notebooks and pens", "ক্যালকুলেটর, খাতা আর কলম"], pic: "calculator" },
  { id: "food", name: ["Snacks", "নাশতা"], line: ["Tea and something to go with it", "চা আর সাথে কিছু একটা"], pic: "cookie" },
  { id: "home", name: ["Plants", "গাছ"], line: ["Green things for a small room", "ছোট ঘরের জন্য সবুজ"], pic: "succulent" },
  { id: "handmade", name: ["Handmade", "হাতে বানানো"], line: ["Clay, jute and paint", "মাটি, পাট আর রং"], pic: "hari" },
  { id: "sports", name: ["Sports", "খেলা"], line: ["For the evening game", "বিকেলের খেলার জন্য"], pic: "ball" },
  { id: "care", name: ["Scent", "সুগন্ধি"], line: ["Perfume, soap and balm", "পারফিউম, সাবান আর বাম"], pic: "perfume" },
];
export type Kind = "gadgets" | "clothes" | "study" | "food" | "home" | "handmade" | "sports" | "care";
export const kind = (id: string) => kinds.find((k) => k.id === id);
/** Colours a shop owner can choose from */
export const awnings: [string, B][] = [["#d42a22", ["Red", "লাল"]], ["#0d5cc6", ["Blue", "নীল"]], ["#0f6b48", ["Green", "সবুজ"]], ["#d9531e", ["Orange", "কমলা"]], ["#7a2e65", ["Plum", "বেগুনি"]], ["#0c1730", ["Navy", "নেভি"]]];
