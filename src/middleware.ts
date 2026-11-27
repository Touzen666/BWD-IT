import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, type AppLocale } from "./i18n/config";

const LOCALE_SET = new Set<string>(LOCALES);

function isStaticPath(pathname: string) {
  return (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  );
}

function firstSegmentLocale(pathname: string): AppLocale | null {
  const seg = pathname.split("/")[1];
  if (seg && LOCALE_SET.has(seg)) return seg as AppLocale;
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isStaticPath(pathname)) {
    return NextResponse.next();
  }

  const detected = firstSegmentLocale(pathname);
  if (detected) {
    const res = NextResponse.next();
    res.headers.set("x-next-locale", detected);
    return res;
  }

  const url = request.nextUrl.clone();
  const suffix = pathname === "/" ? "" : pathname;
  url.pathname = `/${DEFAULT_LOCALE}${suffix}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/", "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
