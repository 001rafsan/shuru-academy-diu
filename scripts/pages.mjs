// Writes the whole site out as plain files into the folder "out", ready for GitHub Pages: node scripts/pages.mjs
// It uses the .next folder, so stop "npm run dev" first. OWNER and REPO can be given if the site moves to another address.
import { spawnSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
const owner = process.env.OWNER ?? "001rafsan", repo = process.env.REPO ?? "shuru-academy-diu", ts = fs.readFileSync("tsconfig.json");
fs.rmSync("out", { recursive: true, force: true });
// There is no server on GitHub Pages, so the language middleware steps aside and the English pages move to the top folder instead.
fs.renameSync("middleware.ts", "middleware.off");
let r; try { r = spawnSync("node", ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_BASE: "/" + repo, NEXT_PUBLIC_SITE: `https://${owner}.github.io/${repo}` } }); }
finally { fs.renameSync("middleware.off", "middleware.ts"); fs.writeFileSync("tsconfig.json", ts); }
if (r.status) process.exit(r.status);
for (const f of fs.readdirSync("out/en")) fs.renameSync(path.join("out/en", f), path.join("out", f)); fs.rmdirSync("out/en");
fs.copyFileSync("out/lost/index.html", "out/404.html"); fs.writeFileSync("out/.nojekyll", "");
const n = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? n(path.join(d, e.name)) : e.name === "index.html" ? 1 : 0), 0); console.log(n("out"), "pages in out");
