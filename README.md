# Shuru Academy DIU

Free animated lessons for the first semester of CSE, next to the shops of the students who go there. English at `/`, Bangla at `/bn`.

This is a trial version (`demo: true` in `lib/site.ts`): search engines are asked to stay away, and the shops, prices and orders are samples. It is not an official website of Daffodil International University.

## Start

```
npm install
npm run dev        # http://localhost:3005
```

## Where things are

| To change | Open |
| --- | --- |
| Name, address, WhatsApp number, sections of the shop | `lib/site.ts` |
| Courses and lessons (text, steps, example, mistakes, questions, both languages) | `lib/courses/*.ts` |
| The drawn animations | `components/learn/scenes/*.tsx` |
| Shops, products, prices, which five shops are on the home page (`home: 1` to `5`) | `lib/shops.ts` |
| Product pictures and their credits | `public/photos/*.webp`, `lib/photos.json` |
| Colours, buttons, sizes | `app/globals.css` |
| Order of the home page | `components/home/Home.tsx` |

**Your own video for a lesson:** put the file in `public/videos/` and add `video: "/videos/name.mp4"` to the lesson. A full address works too. It takes the place of the drawn animation.

**After changing a lesson**, make its PDF and the small pictures again while the site is running (needs Google Chrome): `node scripts/pdf.mjs`, or `node scripts/pdf.mjs logic-gates` for one topic. `node scripts/stills.mjs` does the same for the still pictures of the 3D objects.

## What is still a sample

- The eight shops, their products and prices.
- **Selling:** a shop that a visitor opens under "Open a shop" is kept in that browser only. Nobody else sees it.
- **Orders:** the cart makes a note for each shop, but sends nothing.
- The animations have captions but no voice.
- The four courses follow a first-term list (CSE 112, MAT 101, CSE 115, ENG 101). Other batches have a different set, so check it against the current course offer.

To make selling real, the site needs a database with sign-in, picture storage and a check by the owner before a shop goes live. The shape of a shop and a product is already fixed in `lib/shops.ts`, and all reading and writing goes through `lib/store.ts`, so that file is the one to replace.

## Publish

`node scripts/pages.mjs` writes the whole site as plain files into `out/` for GitHub Pages (stop `npm run dev` first). `bash scripts/publish.sh` sends that folder to the `gh-pages` branch.
