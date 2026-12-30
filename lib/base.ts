/** The folder the site lives in, for example "/shuru" on GitHub Pages. Empty everywhere else.
 *  Next puts it in front of links by itself; pictures and plain addresses need it by hand. */
export const base = process.env.NEXT_PUBLIC_BASE ?? "";
export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
