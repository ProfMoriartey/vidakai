import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "~/i18n/config";

/**
 * English is served without a prefix (/work), other languages with one (/tr/work).
 * Internally every page lives under /[locale], so unprefixed paths are rewritten to /en/…,
 * and /en/… in the address bar is redirected to the unprefixed address.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];

  if (first === defaultLocale) {
    // Share images are linked under /en/ by Next itself; let those through.
    if (/\/(opengraph|twitter)-image/.test(pathname)) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    url.search = search;
    return NextResponse.redirect(url, 308);
  }
  if (isLocale(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next internals, the API and files with an extension (videos, images, sitemap.xml, robots.txt).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
