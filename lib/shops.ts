import type { B } from "./i18n";
import type { Kind } from "./site";
/** Shops and what they sell. All of it is sample data until real students open their shops (see README).
 *  The first five with `home` are the rows of the home page, in that order. Pictures: public/photos/<photo>.webp, credits in lib/photos.json. */
export interface Product {
  slug: string; name: B; price: number;
  /** Old price, struck through */
  was?: number;
  /** Name of a file in public/photos, or a picture the owner uploaded (data:…) */
  photo: string;
  about: B;
  /** Choices such as sizes. The first one is chosen at the start. */
  pick?: { name: B; of: B[] };
  /** Extra words for the search, Banglish included */
  words?: string;
}
export type Icon = "plug" | "shirt" | "notebook" | "coffee" | "sprout" | "vase" | "trophy" | "flower" | "book" | "gift" | "camera" | "utensils";
export interface Shop {
  slug: string; name: B; kind: Kind; icon: Icon; color: string; line: B; about: B;
  /** Place on the home page, 1 to 5. Without it the shop is under "More shops". */
  home?: number;
  products: Product[];
}
const sizes = { name: ["Size", "সাইজ"] as B, of: ["S", "M", "L", "XL"] as B[] };
const shoe = { name: ["Size", "সাইজ"] as B, of: ["40", "41", "42", "43", "44"] as B[] };

export const shops: Shop[] = [
  { slug: "plug-point", name: ["Plug Point", "প্লাগ পয়েন্ট"], kind: "gadgets", icon: "plug", color: "#2456c7", home: 1,
    line: ["small gadgets for long lab days", "লম্বা ল্যাবের দিনের ছোট গ্যাজেট"],
    about: ["Chargers, sound and things you plug in. Everything is switched on and tested in front of you before you pay.", "চার্জার, সাউন্ড আর প্লাগে লাগানোর জিনিস। দাম দেওয়ার আগে সব আপনার সামনে চালিয়ে দেখানো হয়।"],
    products: [
      { slug: "wireless-earbuds", name: ["Wireless earbuds with charging case", "চার্জিং কেসসহ ওয়্যারলেস ইয়ারবাড"], price: 1450, was: 1690, photo: "earbuds", words: "earphone airbuds tws kan bluetooth", about: ["Round matte case, fits the small pocket of your jeans. Good for lesson videos on the bus.", "গোল ম্যাট কেস, জিন্সের ছোট পকেটেও ঢোকে। বাসে বসে লেসন দেখার জন্য দারুণ।"] },
      { slug: "white-keyboard", name: ["Full-size white keyboard", "ফুল সাইজ সাদা কীবোর্ড"], price: 1450, photo: "keyboard", words: "keybord typing coding", about: ["Tall, firm keys, a number pad and a big Enter. Nice for a first C program.", "উঁচু, শক্ত বোতাম, নাম্বার প্যাড আর বড় Enter। প্রথম C প্রোগ্রামের জন্য আরামের।"] },
      { slug: "power-bank", name: ["Slim power bank, 10,000 mAh", "স্লিম পাওয়ার ব্যাংক, ১০,০০০ mAh"], price: 1250, was: 1400, photo: "powerbank", words: "charger charge battery powerbank", about: ["Two phone charges in something the size of a phone.", "ফোনের সমান জিনিসে ফোনের দুইবারের চার্জ।"] },
      { slug: "over-ear-headphones", name: ["Over-ear headphones, black", "ওভার-ইয়ার হেডফোন, কালো"], price: 1850, photo: "headphones", words: "headfone hedphone kan sound", about: ["Soft pads that cover the whole ear, and a headband that folds.", "পুরো কান ঢাকা নরম প্যাড, ভাঁজ করা যায় এমন হেডব্যান্ড।"] },
      { slug: "orange-mouse", name: ["Orange wired mouse", "কমলা তারওয়ালা মাউস"], price: 420, photo: "mouse", words: "mause usb laptop", about: ["Three buttons, a long cable and a colour nobody else in the lab will take by mistake.", "তিন বোতাম, লম্বা তার, আর এমন রং যে ল্যাবে কেউ ভুল করে নেবে না।"] },
      { slug: "usb-hub", name: ["USB hub, four ports", "ইউএসবি হাব, চার পোর্ট"], price: 380, photo: "hub", words: "usb port laptop", about: ["For laptops that came with two ports and a promise.", "যেসব ল্যাপটপে পোর্ট মাত্র দুইটা, তাদের জন্য।"] },
      { slug: "red-pen-drive", name: ["Red pen drive, 32 GB", "লাল পেনড্রাইভ, ৩২ জিবি"], price: 450, was: 520, photo: "flash", words: "pendrive flash drive usb memory storage", about: ["Metal body with a cap. Carry your assignment to the print shop.", "ঢাকনাসহ মেটাল বডি। অ্যাসাইনমেন্ট প্রিন্ট করতে নিয়ে যান।"] },
      { slug: "bluetooth-speaker", name: ["Bluetooth speaker", "ব্লুটুথ স্পিকার"], price: 1150, photo: "speaker", words: "sound box gaan music", about: ["Loud enough for one room, light enough for one hand.", "এক রুমের জন্য যথেষ্ট জোরে, এক হাতের জন্য যথেষ্ট হালকা।"] },
      { slug: "pocket-torch", name: ["Pocket torch with strap", "ফিতাসহ পকেট টর্চ"], price: 350, photo: "torch", words: "tourch light torch load shedding", about: ["For load-shedding, and for the walk back from the library.", "লোডশেডিং আর লাইব্রেরি থেকে ফেরার পথের জন্য।"] },
    ] },
  { slug: "shuta", name: ["Shuta", "সুতা"], kind: "clothes", icon: "shirt", color: "#b3263a", home: 2,
    line: ["clothes for class, bags for books", "ক্লাসের জামা, বইয়ের ব্যাগ"],
    about: ["Plain, washable, and easy to wear five days a week. Try it on at the hand-over, and swap the size on the spot.", "সাদামাটা, ধোয়া সহজ, সপ্তাহে পাঁচ দিন পরা যায়। হাতে পাওয়ার সময় পরে দেখুন, সাইজ সাথে সাথে বদলান।"],
    products: [
      { slug: "check-shirt", name: ["Short-sleeve check shirt", "হাফ হাতা চেক শার্ট"], price: 690, was: 790, photo: "check", pick: sizes, words: "shart half jama", about: ["Light cotton in blue and rose check, with two chest pockets.", "নীল আর গোলাপি চেকের হালকা সুতি, বুকে দুটো পকেট।"] },
      { slug: "day-rucksack", name: ["Day rucksack with laptop sleeve", "ল্যাপটপ রাখার ব্যাকপ্যাক"], price: 1650, was: 1890, photo: "rucksack", words: "bag backpack beg school laptop", about: ["Holds a 15 inch laptop, two notebooks and an umbrella. Rain-safe base.", "১৫ ইঞ্চি ল্যাপটপ, দুটো খাতা আর একটা ছাতা ধরে। তলা বৃষ্টিতে ভেজে না।"] },
      { slug: "pink-formal-shirt", name: ["Pink formal shirt for presentation day", "প্রেজেন্টেশনের দিনের গোলাপি ফরমাল শার্ট"], price: 990, photo: "formal", pick: sizes, words: "shart formal full jama presentation", about: ["Fine stripe, firm collar. Made for the sixty seconds in front of the class.", "সরু স্ট্রাইপ, শক্ত কলার। ক্লাসের সামনের ষাট সেকেন্ডের জন্য।"] },
      { slug: "straight-jeans", name: ["Straight blue jeans", "সোজা কাটের নীল জিন্স"], price: 1150, photo: "jeans", pick: { name: ["Waist", "কোমর"], of: ["28", "30", "32", "34", "36"] }, words: "pant denim jins", about: ["Dark wash, straight leg, no tears.", "গাঢ় রং, সোজা কাট, কোনো ছেঁড়া নেই।"] },
      { slug: "trail-shoes", name: ["Trail shoes, navy and orange", "নেভি-কমলা ট্রেইল জুতা"], price: 2400, photo: "trail", pick: shoe, words: "juta sneaker keds shoe", about: ["A grippy sole for wet corridors and long walks between buildings.", "ভেজা করিডোর আর এক বিল্ডিং থেকে আরেক বিল্ডিং হাঁটার জন্য ভালো গ্রিপ।"] },
      { slug: "three-pairs-of-socks", name: ["Three pairs of socks", "তিন জোড়া মোজা"], price: 240, photo: "socks", words: "moja sock", about: ["Two blue, one mustard. Cotton with a little stretch.", "দুটো নীল, একটা সরিষা রঙের। একটু ইলাস্টিক দেওয়া সুতি।"] },
      { slug: "maroon-backpack", name: ["Maroon backpack", "মেরুন ব্যাকপ্যাক"], price: 1350, photo: "maroonbag", words: "bag beg backpack school", about: ["One big room, one front pocket, padded straps.", "একটা বড় ঘর, সামনে একটা পকেট, নরম স্ট্র্যাপ।"] },
      { slug: "brown-wallet", name: ["Brown leather wallet", "বাদামি চামড়ার মানিব্যাগ"], price: 550, photo: "wallet", words: "moneybag manibag purse chamra", about: ["Six card slots and a place for the student ID.", "ছয়টা কার্ডের ঘর আর স্টুডেন্ট আইডির জায়গা।"] },
    ] },
  { slug: "khata-kolom", name: ["Khata Kolom", "খাতা কলম"], kind: "study", icon: "notebook", color: "#d9531e", home: 3,
    line: ["what the first class asks for", "প্রথম ক্লাসেই যা যা লাগে"],
    about: ["Exam-hall calculators, notebooks and pens, sold in ones and in class packs.", "পরীক্ষার হলের ক্যালকুলেটর, খাতা আর কলম। একটা করেও, পুরো ক্লাসের প্যাকেও।"],
    products: [
      { slug: "scientific-calculator", name: ["Scientific calculator", "সায়েন্টিফিক ক্যালকুলেটর"], price: 1380, was: 1500, photo: "calculator", words: "calculater math casio hisab", about: ["Base-N mode for binary and hex, plus derivatives and integrals to check your answers.", "বাইনারি আর হেক্সের জন্য Base-N মোড, উত্তর মেলানোর জন্য ডেরিভেটিভ আর ইন্টিগ্রাল।"] },
      { slug: "black-notebook", name: ["Black notebook with pen", "কলমসহ কালো নোটবুক"], price: 260, photo: "notebook", words: "khata note diary", about: ["192 ruled pages, a ribbon and a band to keep it shut.", "১৯২ পাতা দাগটানা, একটা ফিতা আর বন্ধ রাখার ব্যান্ড।"] },
      { slug: "ball-pens", name: ["Ball pens, ten in four colours", "বলপেন, চার রঙে দশটা"], price: 90, photo: "pens", words: "kolom pen kalam", about: ["Blue and black for the script, green and red for the notes.", "খাতায় নীল-কালো, নোটে সবুজ-লাল।"] },
      { slug: "sticky-notes", name: ["Yellow sticky notes", "হলুদ স্টিকি নোট"], price: 70, photo: "sticky", words: "postit note stick", about: ["A hundred sheets. One formula on each, all over the wall before finals.", "একশো পাতা। ফাইনালের আগে প্রতিটায় একটা করে সূত্র, পুরো দেয়ালে।"] },
      { slug: "blue-stapler", name: ["Blue stapler", "নীল স্ট্যাপলার"], price: 220, photo: "stapler", words: "stepler pin assignment", about: ["Metal, not plastic. Comes with one box of pins.", "প্লাস্টিক না, মেটাল। এক বাক্স পিনসহ।"] },
      { slug: "colour-pencils", name: ["Colour pencils, a long row", "রঙ পেন্সিল, লম্বা সারি"], price: 320, photo: "colours", words: "color pencil rong pensil drawing", about: ["For cell diagrams, graphs and the odd boring lecture.", "কোষের ছবি, গ্রাফ আর মাঝে মাঝে একঘেয়ে লেকচারের জন্য।"] },
      { slug: "two-hole-punch", name: ["Two-hole punch", "দুই ছিদ্রের পাঞ্চ"], price: 310, photo: "punch", words: "punch machine file", about: ["Cuts fifteen sheets at once, with a guide for A4.", "একবারে পনেরো পাতা কাটে, A4 মাপার গাইডসহ।"] },
      { slug: "red-sharpener", name: ["Red sharpener", "লাল শার্পনার"], price: 30, photo: "sharpener", words: "sharpner pencil cutter", about: ["Two holes: one for pencils, one for the thick colour ones.", "দুটো ছিদ্র: একটা পেন্সিলের, একটা মোটা রঙ পেন্সিলের।"] },
      { slug: "blue-desk-lamp", name: ["Blue desk lamp", "নীল টেবিল ল্যাম্প"], price: 640, was: 720, photo: "lamp", words: "lamp light bati table study", about: ["Bends to the page and not to your roommate's eyes.", "আলো পড়ে খাতায়, রুমমেটের চোখে না।"] },
    ] },
  { slug: "bikel-bela", name: ["Bikel Bela", "বিকেল বেলা"], kind: "food", icon: "coffee", color: "#8a4b20", home: 4,
    line: ["snacks for the gap between classes", "দুই ক্লাসের ফাঁকের নাশতা"],
    about: ["Made in the morning, handed over from three to six in the afternoon. Order before noon.", "সকালে বানানো, বিকেল তিনটা থেকে ছয়টার মধ্যে হাতে হাতে। দুপুরের আগে অর্ডার দিন।"],
    products: [
      { slug: "chocolate-chip-cookie", name: ["Chocolate chip cookie", "চকলেট চিপ কুকি"], price: 60, photo: "cookie", words: "biscuit cooki", about: ["As big as your palm. Crisp at the edge, soft inside.", "হাতের তালুর সমান। কিনারা মচমচে, ভেতরে নরম।"] },
      { slug: "samosa", name: ["Two hot samosas", "দুটো গরম সমুচা"], price: 40, photo: "samosa", words: "samucha somucha shingara singara nasta", about: ["Fried after you order, never before. Tamarind sauce comes along.", "অর্ডারের পরেই ভাজা, আগে নয়। সাথে তেঁতুলের সস।"] },
      { slug: "lemon-iced-tea", name: ["Lemon iced tea", "লেবু দেওয়া ঠান্ডা চা"], price: 70, photo: "icedtea", words: "cha tea lebu ice drink thanda", about: ["Black tea, lemon, not much sugar. Bring your own bottle and pay ten taka less.", "লাল চা, লেবু, চিনি কম। নিজের বোতল আনলে দশ টাকা কম।"] },
      { slug: "brownie-box", name: ["Brownie box, four pieces", "ব্রাউনি বক্স, চার পিস"], price: 280, was: 320, photo: "brownie", words: "cake chocolate browni", about: ["Dense, dark, and made to be shared with a study group.", "ঘন, গাঢ় চকলেট। স্টাডি গ্রুপের সাথে ভাগ করে খাওয়ার জন্য।"] },
      { slug: "butter-croissant", name: ["Butter croissant", "বাটার ক্রোসঁ"], price: 110, photo: "croissant", words: "croisant bread ruti", about: ["Baked at dawn. Best before the ten o'clock class.", "ভোরে বেক করা। দশটার ক্লাসের আগে সবচেয়ে ভালো।"] },
      { slug: "loose-black-tea", name: ["Loose black tea, 200 g", "খোলা চা পাতা, ২০০ গ্রাম"], price: 190, photo: "tealeaf", words: "cha pata tea leaf", about: ["Whole leaf, for the kettle in your mess room.", "আস্ত পাতা, মেসের কেটলির জন্য।"] },
      { slug: "sesame-laddu", name: ["Sesame laddu, six pieces", "তিলের লাড্ডু, ছয় পিস"], price: 210, photo: "laddu", words: "ladoo naru til mishti sweet", about: ["Sesame and jaggery, rolled by hand. Keeps for a week in the tin.", "তিল আর গুড়, হাতে গোল করা। কৌটায় এক সপ্তাহ ভালো থাকে।"] },
      { slug: "roasted-peanuts", name: ["Roasted peanuts, 250 g", "ভাজা বাদাম, ২৫০ গ্রাম"], price: 80, photo: "peanut", words: "badam nut", about: ["In the shell. The official food of every campus field.", "খোসাসহ। সব ক্যাম্পাস মাঠের আসল খাবার।"] },
    ] },
  { slug: "tob", name: ["Tob", "টব"], kind: "home", icon: "sprout", color: "#2f7a36", home: 5,
    line: ["plants that survive exam week", "পরীক্ষার সপ্তাহেও যে গাছ বাঁচে"],
    about: ["Plants for one window and a forgetful owner. Each one comes potted, with a card that says when to water.", "এক জানালা আর ভুলোমনা মালিকের জন্য গাছ। প্রতিটা টবে লাগানো, কবে পানি দেবেন তার কার্ডসহ।"],
    products: [
      { slug: "two-succulents-marbled-pot", name: ["Two succulents in a marbled pot", "মার্বেল নকশার টবে দুই সাকুলেন্ট"], price: 480, photo: "zz", words: "gach plant indoor cactus sukulent", about: ["Two plants, one pot, a layer of pebbles. Water it twice a month.", "দুটো গাছ, এক টব, উপরে নুড়ি। মাসে দুবার পানি।"] },
      { slug: "succulent-swirl-pot", name: ["Succulent in a swirl pot", "নকশা টবে সাকুলেন্ট"], price: 260, photo: "succulent", words: "cactus gach plant sukulent", about: ["Small enough for the corner of a desk, happy in full sun.", "টেবিলের কোণে আঁটে, রোদে খুশি।"] },
      { slug: "monstera-blue-pot", name: ["Monstera in a blue pot", "নীল টবে মনস্টেরা"], price: 950, was: 1100, photo: "monstera", words: "gach plant monstera leaf", about: ["Knee high now, shoulder high by the time you graduate.", "এখন হাঁটু সমান, পাস করতে করতে কাঁধ সমান।"] },
      { slug: "red-pot-plant", name: ["Long-leaf plant in a red pot", "লাল টবে লম্বা পাতার গাছ"], price: 220, photo: "spider", words: "gach plant lal tob", about: ["Thin arching leaves. Likes a bright window and doesn't mind a missed day.", "চিকন বাঁকানো পাতা। আলো পছন্দ, একদিন পানি না পেলেও রাগ নেই।"] },
      { slug: "trailing-plant-white-pot", name: ["Trailing plant in a white pot", "সাদা টবে ঝুলন্ত গাছ"], price: 300, photo: "jade", words: "gach plant jhulonto lota", about: ["Let it hang over the edge of the bookshelf.", "বইয়ের তাকের কিনারা থেকে ঝুলতে দিন।"] },
      { slug: "clay-pot", name: ["Clay pot, empty", "খালি মাটির টব"], price: 90, photo: "pot", words: "tob mati pot", about: ["Eight inches, with a hole in the base. Clay lets the roots breathe.", "আট ইঞ্চি, নিচে ছিদ্র। মাটির টবে শিকড় শ্বাস নেয়।"] },
      { slug: "cane-basket", name: ["Cane basket", "বেতের ঝুড়ি"], price: 350, photo: "basket", words: "jhuri bet busket", about: ["Hides a plastic pot, or carries one home.", "প্লাস্টিকের টব ঢাকে, আবার বাড়িও নিয়ে যায়।"] },
    ] },
  { slug: "mati", name: ["Mati", "মাটি"], kind: "handmade", icon: "vase", color: "#a8432a",
    line: ["clay, jute and paint, by hand", "হাতে গড়া মাটি, পাট আর রং"],
    about: ["Pots, mugs and bags made by hand. No two are the same, so the one you get will differ a little from the picture.", "হাতে বানানো হাঁড়ি, মগ আর ব্যাগ। দুটো কখনো এক হয় না, তাই ছবির সাথে একটু পার্থক্য থাকবে।"],
    products: [
      { slug: "shokher-hari", name: ["Shokher hari, painted pot", "শখের হাঁড়ি"], price: 450, photo: "hari", words: "hari pot paint folk boishakh gift", about: ["The painted wedding pot of Rajshahi, now holding pens on a desk.", "রাজশাহীর আঁকা বিয়ের হাঁড়ি, এখন টেবিলে কলম রাখে।"] },
      { slug: "blue-glaze-mug", name: ["Blue glazed mug", "নীল গ্লেজের মগ"], price: 380, photo: "mug", words: "cup kap mog cha coffee", about: ["Holds a proper amount of tea. Safe in hot water.", "ঠিক পরিমাণ চা ধরে। গরম পানিতে নিরাপদ।"] },
      { slug: "carved-cup", name: ["Carved white cup", "খোদাই করা সাদা কাপ"], price: 360, photo: "cup", words: "mug kap cha", about: ["Raised leaves all the way round. You can feel them.", "চারপাশে উঁচু পাতার নকশা। হাতে টের পাওয়া যায়।"] },
      { slug: "clay-jug-set", name: ["Clay jug, cup and bowl", "মাটির জগ, কাপ আর বাটি"], price: 780, photo: "clay", words: "mati jog bati terracotta pohela boishakh", about: ["Red clay, no glaze. Keeps water cool without a fridge.", "লাল মাটি, গ্লেজ ছাড়া। ফ্রিজ ছাড়াই পানি ঠান্ডা রাখে।"] },
      { slug: "two-painted-teapots", name: ["Red teapot with painted flowers", "ফুল আঁকা লাল চায়ের কেটলি"], price: 890, photo: "teapots", words: "ketli kettle cha tea pot", about: ["Side handle, small spout. The price is for one, choose the shape.", "পাশে হাতল, ছোট নল। দাম একটার, আকার বেছে নিন।"], pick: { name: ["Shape", "আকার"], of: [["Tall", "লম্বা"], ["Round", "গোল"]] } },
      { slug: "jute-bag", name: ["Printed jute bag", "ছাপা পাটের ব্যাগ"], price: 250, photo: "jute", words: "pat bag beg tote", about: ["Carries books or vegetables. Says no to plastic for you.", "বই বা সবজি, দুটোই নেয়। প্লাস্টিককে আপনার হয়ে না বলে।"] },
      { slug: "folding-hand-fan", name: ["Folding hand fan", "ভাঁজ করা হাতপাখা"], price: 180, photo: "fan", words: "pakha hat load shedding", about: ["For load-shedding, and for looking good during it.", "লোডশেডিংয়ের জন্য, আর তখনও সুন্দর দেখানোর জন্য।"] },
    ] },
  { slug: "extra-time", name: ["Extra Time", "এক্সট্রা টাইম"], kind: "sports", icon: "trophy", color: "#0d6b80",
    line: ["for the field behind the building", "বিল্ডিংয়ের পেছনের মাঠের জন্য"],
    about: ["Bats, balls and shoes for the evening game. Teams get a price for eleven.", "বিকেলের খেলার ব্যাট, বল আর জুতা। পুরো দলের জন্য আলাদা দাম।"],
    products: [
      { slug: "cricket-bat", name: ["Cricket bat", "ক্রিকেট ব্যাট"], price: 1250, photo: "bat", words: "bat kriket khela", about: ["Oiled and knocked in, with a new grip.", "তেল দেওয়া, নক করা, নতুন গ্রিপসহ।"] },
      { slug: "cricket-ball", name: ["Red cricket ball", "লাল ক্রিকেট বল"], price: 480, photo: "ball", words: "bol kriket leather khela", about: ["Four-piece leather, 156 g. Not for tape-ball rules.", "চার টুকরা চামড়া, ১৫৬ গ্রাম। টেপ-টেনিসের জন্য নয়।"] },
      { slug: "tennis-racket", name: ["Tennis racket with ball", "বলসহ টেনিস র‍্যাকেট"], price: 1900, was: 2200, photo: "racket", words: "raket tenis khela", about: ["Light frame for beginners, strung and ready.", "নতুনদের জন্য হালকা ফ্রেম, তার লাগানো, তৈরি।"] },
      { slug: "running-shoes", name: ["Running shoes, purple", "দৌড়ের জুতা, বেগুনি"], price: 2600, photo: "runner", pick: shoe, words: "juta keds sneaker run", about: ["Bright laces, soft heel. Try them on before you pay.", "উজ্জ্বল ফিতা, নরম গোড়ালি। দাম দেওয়ার আগে পরে দেখুন।"] },
      { slug: "rubber-string-ball", name: ["Rubber string ball", "রাবারের সুতা বল"], price: 150, photo: "koosh", words: "bol toy stress khela", about: ["Easy to catch, hard to stop playing with.", "ধরা সহজ, খেলা থামানো কঠিন।"] },
    ] },
  { slug: "attar-goli", name: ["Attar Goli", "আতর গলি"], kind: "care", icon: "flower", color: "#7a2e65",
    line: ["scent and soap, small bottles", "সুগন্ধি আর সাবান, ছোট বোতলে"],
    about: ["Small sizes at student prices. Smell first, buy later.", "ছাত্রদের দামে ছোট সাইজ। আগে গন্ধ নিন, পরে কিনুন।"],
    products: [
      { slug: "black-bottle-perfume", name: ["Perfume in a black bottle", "কালো বোতলের পারফিউম"], price: 850, photo: "perfume", words: "attar ator scent sent parfum", about: ["Wood and a little vanilla. One spray lasts until the last class.", "কাঠ আর একটু ভ্যানিলা। এক স্প্রেতে শেষ ক্লাস পর্যন্ত।"] },
      { slug: "laurel-soap", name: ["Olive and laurel soap", "জলপাই ও লরেল সাবান"], price: 220, photo: "soap", words: "saban shaban", about: ["A heavy handmade bar, for hands, face and hair.", "হাতে বানানো ভারী সাবান, হাত, মুখ আর চুলের জন্য।"] },
      { slug: "lip-balm", name: ["Lip balm, six flavours", "লিপ বাম, ছয় স্বাদ"], price: 160, photo: "balm", words: "lipbalm thot winter sheet", about: ["The price is for one. Winter on campus is dry.", "দাম একটার। শীতে ক্যাম্পাস বেশ শুকনো।"] },
    ] },
];
export const shop = (slug: string) => shops.find((s) => s.slug === slug);
export const homeShops = shops.filter((s) => s.home).sort((a, b) => a.home! - b.home!);
export const moreShops = shops.filter((s) => !s.home);
export const products = shops.flatMap((s) => s.products.map((p) => ({ s, p })));
export const product = (s: string, p: string) => products.find((x) => x.s.slug === s && x.p.slug === p);
export const productHref = (s: Pick<Shop, "slug">, p: Pick<Product, "slug">) => `/shops/${s.slug}/${p.slug}`;
/** What helps in a course, shown next to its lessons: "shop/product" */
export const useful: Record<string, string[]> = {
  "cse-112": ["khata-kolom/scientific-calculator", "plug-point/white-keyboard", "plug-point/red-pen-drive", "khata-kolom/black-notebook"],
  "mat-101": ["khata-kolom/scientific-calculator", "khata-kolom/sticky-notes", "khata-kolom/ball-pens", "bikel-bela/lemon-iced-tea"],
  "cse-115": ["khata-kolom/colour-pencils", "khata-kolom/black-notebook", "tob/succulent-swirl-pot", "khata-kolom/sticky-notes"],
  "eng-101": ["shuta/pink-formal-shirt", "plug-point/wireless-earbuds", "khata-kolom/black-notebook", "bikel-bela/chocolate-chip-cookie"],
};
export const usefulFor = (c: string) => (useful[c] ?? []).map((x) => product(...(x.split("/") as [string, string]))).filter((x) => !!x);
