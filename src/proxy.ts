import { NextRequest, NextResponse } from "next/server";

import {
  defaultLocale,
  getPreferredLocale,
  isLocale,
  localeCookieName,
} from "@/src/lib/i18n";

const PUBLIC_FILE = /\.(.*)$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathnameLocale = pathname.split("/")[1];
  if (pathnameLocale && isLocale(pathnameLocale)) {
    const response = NextResponse.next();
    response.cookies.set(localeCookieName, pathnameLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  const localeFromCookie = request.cookies.get(localeCookieName)?.value;
  if (localeFromCookie && isLocale(localeFromCookie)) {
    const nextUrlFromCookie = request.nextUrl.clone();
    const normalizedPathFromCookie = pathname === "/" ? "" : pathname;
    nextUrlFromCookie.pathname = `/${localeFromCookie}${normalizedPathFromCookie}`;
    return NextResponse.redirect(nextUrlFromCookie);
  }

  const preferredLocale = getPreferredLocale(request.headers.get("accept-language"));
  const locale = preferredLocale ?? defaultLocale;
  const normalizedPath = pathname === "/" ? "" : pathname;

  const nextUrl = request.nextUrl.clone();
  nextUrl.pathname = `/${locale}${normalizedPath}`;

  return NextResponse.redirect(nextUrl);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
