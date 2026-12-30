import { base } from "./base";
/** Address of a picture: a file in public/photos, or one the shop owner uploaded */
export const photo = (p: string) => (p.startsWith("data:") ? p : `${base}/photos/${p}.webp`);
