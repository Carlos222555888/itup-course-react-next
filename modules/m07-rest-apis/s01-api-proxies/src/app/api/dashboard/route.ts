//# GET /api/dashboard?cities=

import { NextRequest, NextResponse } from "next/server";
import { getCityWeather, type CityWeather } from "@/lib/weather";
import { errorResponse, failures, isValidCity } from "@/lib/api-response";
const MAX_CITIES = 6;
export interface DashboardData {
  cities: CityWeather[];
  failed: { city: string; reason: string }[];
}
// GET /api/dashboard?cities=Lisbon,London,Tokyo - several cities in one round trip
export async function GET(request: NextRequest) {
  const cities = (request.nextUrl.searchParams.get("cities") ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  if (
    cities.length === 0 ||
    cities.length > MAX_CITIES ||
    !cities.every(isValidCity)
  ) {
    return errorResponse(
      "BAD_REQUEST",
      `Send 1 to ${MAX_CITIES} city names, for example ?cities=Lisbon,London`,
      400,
    );
  }
  // Aggregate: all cities in parallel. getCityWeather never throws, so one bad city
  // doesn't break the others (with functions that can throw, use Promise.allSettled)
  const results = await Promise.all(cities.map((city) => getCityWeather(city)));
  const data: DashboardData = { cities: [], failed: [] };
  results.forEach((result, i) => {
    if (result.ok) data.cities.push(result.data);
    else
      data.failed.push({
        city: cities[i],
        reason: failures[result.code].message(cities[i]),
      });
  });
  // Nothing worked because of the weather service (not because of unknown names): a 502
  const serviceFailed = results.every((r) => !r.ok && r.code !== "NOT_FOUND");
  if (data.cities.length === 0 && serviceFailed) {
    return errorResponse(
      "UPSTREAM_ERROR",
      "The weather service is unavailable",
      502,
    );
  }
  return NextResponse.json({ data });
}
