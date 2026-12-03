//# error format, status codes, city validation

import { NextResponse } from "next/server";
import type { WeatherResult } from "@/lib/weather";
// One error format for every route: { error: { code, message } }
export type ErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "UPSTREAM_ERROR"
  | "UPSTREAM_TIMEOUT";
export interface ApiErrorBody {
  error: { code: ErrorCode; message: string };
}
export function errorResponse(
  code: ErrorCode,
  message: string,
  status: number,
) {
  return NextResponse.json<ApiErrorBody>(
    { error: { code, message } },
    { status },
  );
}
type Failure = Extract<WeatherResult, { ok: false }>["code"];
// A status code the client can act on, and a message without internal details
type FailureInfo = { status: number; message: (city: string) => string };
export const failures: Record<Failure, FailureInfo> = {
  NOT_FOUND: { status: 404, message: (city) => `No city called "${city}"` },
  UPSTREAM_TIMEOUT: {
    status: 504,
    message: () => "The weather service is too slow",
  },
  UPSTREAM_ERROR: {
    status: 502,
    message: () => "The weather service is unavailable",
  },
};
export function failureResponse(code: Failure, city: string) {
  const { status, message } = failures[code];
  return errorResponse(code, message(city), status);
}
// City names: letters (any language), spaces, dots, apostrophes and hyphens
const CITY = /^[\p{L} .'-]{1,60}$/u;
export function isValidCity(city: string) {
  return CITY.test(city);
}
