import { NextResponse, type NextRequest } from "next/server";
/** English has no prefix, Bangla lives under /bn. Inside the app both are folders of app/[lang]. */
export function middleware(r: NextRequest) {
  const u = r.nextUrl.clone(), first = u.pathname.split("/")[1];
  if (first === "bn") return NextResponse.next();
  if (first === "en") { u.pathname = u.pathname.slice(3) || "/"; return NextResponse.redirect(u, 308); }
  u.pathname = "/en" + (u.pathname === "/" ? "" : u.pathname); return NextResponse.rewrite(u);
}
export const config = { matcher: ["/((?!_next/|photos/|pdf/|still/|fonts/|icon.svg|favicon.ico|robots.txt|sitemap.xml).*)"] };
