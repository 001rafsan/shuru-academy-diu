import type Lenis from "lenis";
/** Scrolls to a place on the page, with or without smooth scrolling. */
export const scrollToY = (y: number) => { const l = (window as unknown as { lenis?: Lenis }).lenis; if (l) l.scrollTo(y); else scrollTo({ top: y }); };
