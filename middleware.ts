import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { GUEST_COOKIE } from "@/lib/constants";

const AUTH_ROUTES = ["/sign-in", "/sign-up"];
const GUEST_RESTRICTED_ROUTES = ["/watchlist"];

export function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const isGuest = request.cookies.get(GUEST_COOKIE)?.value === "1";
  const { pathname } = request.nextUrl;
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  const isGuestRestricted = GUEST_RESTRICTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isGuestRestricted && (isGuest || !sessionCookie)) {
    return NextResponse.redirect(
      new URL("/sign-in?reason=watchlist", request.url)
    );
  }

  if (!sessionCookie && !isGuest && !isAuthRoute) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (sessionCookie && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|assets|.*\\..*).*)",
  ],
};
