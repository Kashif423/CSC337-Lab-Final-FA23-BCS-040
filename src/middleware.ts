import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
export async function middleware(request: NextRequest) {
  const id = request.headers.get("x-correlation-id") || crypto.randomUUID();
  const headers = new Headers(request.headers);
  headers.set("x-correlation-id", id);
  const path = request.nextUrl.pathname;
  if (path.startsWith("/dashboard") || path.startsWith("/staff")) {
    const token = await getToken({ req: request });
    if (!token) return NextResponse.redirect(new URL(`/login?callbackUrl=${encodeURIComponent(path)}`, request.url), { headers: { "x-correlation-id": id } });
    if (path.startsWith("/staff") && token.role !== "staff") return NextResponse.redirect(new URL("/dashboard", request.url), { headers: { "x-correlation-id": id } });
  }
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("x-correlation-id", id);
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };

