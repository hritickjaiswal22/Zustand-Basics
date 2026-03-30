// middleware.ts  (at project root, next to package.json)
import { NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/register", "/mockServiceWorker.js"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths through
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Read Zustand persisted storage from cookie
  const userStorage = request.cookies.get("user-storage")?.value;

  let isRegistered = false;
  if (userStorage) {
    try {
      const parsed = JSON.parse(decodeURIComponent(userStorage));
      isRegistered = parsed?.state?.isRegistered === true;
    } catch {
      isRegistered = false;
    }
  }

  if (!isRegistered) {
    return NextResponse.redirect(new URL("/register", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api|mockServiceWorker.js).*)",
  ],
};
