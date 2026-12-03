//# GET /api/weather?city=

import { NextRequest, NextResponse } from "next/server";
import { getCityWeather } from "@/lib/weather";
import {
  errorResponse,
  failureResponse,
  isValidCity,
} from "@/lib/api-response";
// GET /api/weather?city=Lisbon - one city
export async function GET(request: NextRequest) {
  // 1. Receive and validate
  const city = request.nextUrl.searchParams.get("city")?.trim() ?? "";
  if (!isValidCity(city)) {
    return errorResponse(
      "BAD_REQUEST",
      "Send a city name, for example ?city=Lisbon",
      400,
    );
  }
  // 2. Fetch (cached, with timeout and retries) and transform - see lib/weather.ts
  const result = await getCityWeather(city);
  if (!result.ok) return failureResponse(result.code, city);
  // 3. Return only the fields the dashboard needs
  return NextResponse.json({ data: result.data });
}
