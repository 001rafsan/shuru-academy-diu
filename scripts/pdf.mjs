// Prints every note as a PDF and takes a small picture of its first page. Start the site first (npm run dev), then: node scripts/pdf.mjs [part of a name]
// It needs Google Chrome on the computer.
import { chromium } from "playwright-core"; import sharp from "sharp"; import fs from "node:fs";
const at = process.env.AT ?? "http://localhost:3005", only = process.argv[2] ?? "", src = (f) => fs.readFileSync(`lib/courses/${f}.ts`, "utf8");
const jobs = ["cse112", "mat101", "cse115", "eng101"].flatMap((f) => { const t = src(f), slugs = [...t.matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1]); return slugs.map((s, i) => ({ s, course: i === 0 })); }).filter((j) => j.s.includes(only)).flatMap((j) => ["en", "bn"].map((l) => ({ ...j, l })));
fs.mkdirSync("public/pdf", { recursive: true }); fs.mkdirSync("public/still", { recursive: true });
const b = await chromium.launch({ channel: "chrome" }), ctx = await b.newContext({ viewport: { width: 900, height: 1200 }, reducedMotion: "reduce" }); let sum = 0; const pages = [];
const work = async () => { const p = await ctx.newPage(); for (let j; (j = jobs.shift()); ) { const r = await p.goto(`${at}${j.l === "bn" ? "/bn" : ""}/notes/${j.s}`, { waitUntil: "load", timeout: 60000 }); if (!r.ok()) throw new Error(`${j.s}: ${r.status()}`); await p.evaluate(() => document.fonts.ready);
  // The page around the sheet goes away for the picture; a sheet that is a little too long is made a little smaller.
  await p.addStyleTag({ content: "header, footer, .noprint, nav { display: none !important }" }); await p.$$eval(".sheet-paper", (a) => a.forEach((x) => { for (let z = 1; z > 0.8 && x.getBoundingClientRect().height > 1123.5; ) { z -= 0.01; x.style.zoom = z; x.style.width = 794 / z + "px"; x.style.minHeight = 1122 / z + "px"; } }));
  const f = `public/pdf/${j.s}-${j.l}.pdf`; const h = await p.$$eval(".sheet-paper", (a) => a.map((x) => Math.round(x.getBoundingClientRect().height))); pages.push([j.s, j.l, ...h]);
  if (!j.course) await sharp(await p.locator(".sheet-paper").first().screenshot()).resize(620, 877, { fit: "cover", position: "top" }).webp({ quality: 78 }).toFile(`public/still/note-${j.s}-${j.l}.webp`);
  await p.pdf({ path: f, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true }); sum += fs.statSync(f).size; } };
await Promise.all([work(), work()]); await b.close(); console.log(pages.length, "PDFs,", Math.round(sum / 1024), "KB; sheets taller than one A4 page:", pages.filter((x) => x.slice(2).some((h) => h > 1124)).map((x) => x.join(" ")).join(" | ") || "none");
