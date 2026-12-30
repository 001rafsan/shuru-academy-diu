import type { NextConfig } from "next";

/** Set by scripts/pages.mjs: the folder on GitHub Pages. The site is then written out as plain files. */
const base = process.env.NEXT_PUBLIC_BASE;
const config: NextConfig = {
  // Photos are already sized and compressed by scripts/photos.mjs.
  images: { unoptimized: true },
  devIndicators: false,
  // A test build can go to its own folder, so it never disturbs the live preview: DIST=.next-check npx next build
  distDir: process.env.DIST ?? ".next",
  ...(base ? { output: "export" as const, basePath: base, trailingSlash: true } : {}),
};
export default config;
