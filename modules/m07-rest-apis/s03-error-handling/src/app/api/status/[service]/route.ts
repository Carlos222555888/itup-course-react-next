// # GET /api/status/:service

import { NextRequest, NextResponse } from "next/server";
import { forced, pickScenario, services } from "@/lib/mock-services";
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/status/[service]">,
) {
  const { service } = await ctx.params;
  const config = Object.hasOwn(services, service)
    ? services[service]
    : undefined;
  if (!config) {
    return NextResponse.json(
      {
        error: { code: "UNKNOWN_SERVICE", message: `No service "${service}"` },
      },
      { status: 404 },
    );
  }
  const force = request.nextUrl.searchParams.get("force") ?? "";
  const scenario = forced[force] ?? pickScenario(config.scenarios);
  // Network latency - or 15 s for a slow answer
  await sleep(scenario.kind === "slow" ? 15_000 : 300 + Math.random() * 1200);
  switch (scenario.kind) {
    case "error":
      return NextResponse.json(
        { error: { code: scenario.code, message: scenario.message } },
        {
          status: scenario.status,
          headers: scenario.status === 429 ? { "Retry-After": "5" } : undefined,
        },
      );
    case "html":
      return new Response(
        "<html><body><h1>502 Bad Gateway</h1></body></html>",
        {
          status: 502,
          headers: { "Content-Type": "text/html" },
        },
      );
    case "bad-shape":
      return NextResponse.json({ data: { state: "ok" } });
    default: // ok and slow
      return NextResponse.json({
        data: { status: config.status, metrics: config.metrics() },
      });
  }
}
