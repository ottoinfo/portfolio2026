import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const homePagePaths = ["/about", "/timeline", "/personal", "/interest"];

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const isHomePage = homePagePaths.includes(request.nextUrl.pathname);

  if (isHomePage) {
    return NextResponse.rewrite(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  // Match multiple URL patterns - all will redirect to /home
  matcher: ["/((?!api|_next|_vercel|monitoring-tunnel|.*\\..*).*)"],
};
