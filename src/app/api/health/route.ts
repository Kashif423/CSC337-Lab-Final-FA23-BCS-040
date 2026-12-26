import { NextResponse } from "next/server";
import pino from "pino";
import { apiBase } from "@/lib/api";
export const dynamic = "force-dynamic";
const started = Date.now();
const logger = pino();
export async function GET(request: Request) {
  const correlationId = request.headers.get("x-correlation-id") || crypto.randomUUID();
  const log = logger.child({ correlationId });
  log.info({ path: "/api/health" }, "health request received");
  let reachable = false;
  try { const response = await fetch(apiBase + "/swagger/v1/swagger.json", { signal: AbortSignal.timeout(3000), cache: "no-store" }); reachable = response.ok; } catch { reachable = false; }
  log.info({ api: reachable ? "up" : "down" }, "dependency check finished");
  return NextResponse.json({ status: reachable ? "healthy" : "unhealthy", uptime: Math.floor((Date.now() - started) / 1000), timestamp: new Date().toISOString(), dependencies: { api: reachable ? "up" : "down" } }, { status: reachable ? 200 : 503, headers: { "x-correlation-id": correlationId } });
}

