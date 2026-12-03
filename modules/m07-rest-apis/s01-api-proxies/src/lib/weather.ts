//# getCityWeather(): transform + 'use cache'

import { cacheLife } from "next/cache";
import { fetchJson, UpstreamError } from "@/lib/upstream";
// The shape the dashboard needs - not the external API's shape
export interface CityWeather {
  city: string;
  country: string;
  temperature: number; // Â°C
  humidity: number; // %
  windSpeed: number; // km/h
  condition: string;
  observedAt: string; // when the weather service measured it (local time of the city)
  fetchedAt: string; // when our server called the external API (ISO)
}
// The cached function returns failures instead of throwing them: an error thrown out of
// 'use cache' reaches the caller as a plain Error (its class and extra fields are lost)
export type WeatherResult =
  | { ok: true; data: CityWeather }
  | { ok: false; code: "NOT_FOUND" | "UPSTREAM_TIMEOUT" | "UPSTREAM_ERROR" };
// Raw responses from Open-Meteo (only the fields we use)
interface GeocodingResponse {
  results?: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }[];
}
interface ForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}
// WMO weather codes used by Open-Meteo, grouped into readable labels
function describe(code: number): string {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorm";
}
// Cached per city: repeated requests within a minute don't call Open-Meteo again.
// 'use cache' must be in a helper like this one, not directly in the Route Handler.
export async function getCityWeather(city: string): Promise<WeatherResult> {
  "use cache";
  try {
    const geoUrl =
      `${process.env.GEOCODING_API_URL}?name=${encodeURIComponent(city)}` +
      "&count=1&language=en&format=json";
    const geo = await fetchJson<GeocodingResponse>(geoUrl);
    const place = geo.results?.[0];
    if (!place) {
      cacheLife("minutes"); // an unknown city stays unknown: cache that answer too
      return { ok: false, code: "NOT_FOUND" };
    }
    const weatherUrl =
      `${process.env.WEATHER_API_URL}?latitude=${place.latitude}` +
      `&longitude=${place.longitude}` +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
      "&timezone=auto";
    const { current } = await fetchJson<ForecastResponse>(weatherUrl);
    cacheLife({ stale: 30, revalidate: 60, expire: 300 }); // seconds
    // Transform: rename, round and add a readable condition
    return {
      ok: true,
      data: {
        city: place.name,
        country: place.country,
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        condition: describe(current.weather_code),
        observedAt: current.time,
        fetchedAt: new Date().toISOString(),
      },
    };
  } catch (err) {
    console.error("[weather]", err); // details in the server log only
    // Cache a failure only briefly, so the next request tries again
    cacheLife("seconds");
    const timedOut = err instanceof UpstreamError && err.status === 504;
    return {
      ok: false,
      code: timedOut ? "UPSTREAM_TIMEOUT" : "UPSTREAM_ERROR",
    };
  }
}
