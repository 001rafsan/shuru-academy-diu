/** Makes a phone photo small enough to keep in the browser: at most 640 px, on a clear background when the picture has one. */
export async function shrink(f: File, max = 640): Promise<string> {
  const b = await createImageBitmap(f), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); c.getContext("2d")!.drawImage(b, 0, 0, c.width, c.height); b.close();
  let out = c.toDataURL("image/webp", 0.82); if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/png"); return out;
}
/** A name turned into an address: latin letters stay, anything else falls back to a number */
export const slugify = (s: string, taken: string[]) => { const base = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "item"; let x = base, n = 2; while (taken.includes(x)) x = `${base}-${n++}`; return x; };
