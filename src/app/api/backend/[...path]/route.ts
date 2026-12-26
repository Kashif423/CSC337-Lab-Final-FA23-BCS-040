import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { apiBase } from "@/lib/api";
async function forward(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const { path } = await context.params;
  if (path[0] !== "api" || !["equipment", "loans"].includes(path[1])) return NextResponse.json({ message: "Not found" }, { status: 404 });
  if (request.method !== "GET" && session.user.role !== "student") return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const response = await fetch(apiBase + "/" + path.join("/") + request.nextUrl.search, { method: request.method, headers: { Authorization: `Bearer ${session.accessToken}`, "Content-Type": "application/json" }, body: request.method === "GET" ? undefined : await request.text(), cache: "no-store" });
  return new NextResponse(await response.text(), { status: response.status, headers: { "Content-Type": "application/json" } });
}
export { forward as GET, forward as POST, forward as PATCH };
