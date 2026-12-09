import Negotiator from "negotiator";
import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

/** Picks the best supported locale from the Accept-Language header. */
function getLocale(request: NextRequest) {
  // Negotiator expects a plain record, not a Headers object
  const headers = Object.fromEntries(request.headers);
  const negotiator = new Negotiator({ headers });

  return negotiator.language([...locales]) ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) return;

  // e.g. "/" -> "/pt-BR"
  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Only the root needs a redirect; every page lives under /[lang]
  matcher: ["/"],
};
