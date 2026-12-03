// # safeFetch(): timeout, status, validation -> Result

import { z } from "zod";
import { ErrorBodySchema } from "./schemas";
export type FetchError =
  | { kind: "network" } // no response at all: offline, DNS, server down
  | { kind: "timeout" } // no response in time
  | {
      kind: "http";
      status: number;
      code?: string; // our API's error code, e.g. DB_POOL_EXHAUSTED
      message?: string;
      retryAfterMs?: number; // from the Retry-After header
    }
  // A 2xx we can't use: not JSON, or not the expected shape
  | { kind: "invalid"; status: number };
export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: FetchError };
interface SafeFetchOptions {
  timeoutMs?: number;
  signal?: AbortSignal; // to cancel when the component unmounts
}
// Never throws for a failed request: every outcome comes back as a Result
export async function safeFetch<T>(
  url: string,
  schema: z.ZodType<T>,
  { timeoutMs = 5000, signal }: SafeFetchOptions = {},
): Promise<Result<T>> {
  const timeout = AbortSignal.timeout(timeoutMs);
  let res: Response;
  try {
    const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
    res = await fetch(url, { signal: combined });
  } catch (err) {
    if (signal?.aborted) throw err; // cancelled by us: nothing to show
    return {
      ok: false,
      error: { kind: timeout.aborted ? "timeout" : "network" },
    };
  }
  // An HTML error page isn't JSON
  const body: unknown = await res.json().catch(() => undefined);
  if (!res.ok) {
    const parsed = ErrorBodySchema.safeParse(body);
    const retryAfter = Number(res.headers.get("Retry-After")); // seconds
    return {
      ok: false,
      error: {
        kind: "http",
        status: res.status,
        code: parsed.data?.error.code,
        message: parsed.data?.error.message,
        retryAfterMs: retryAfter > 0 ? retryAfter * 1000 : undefined,
      },
    };
  }
  const parsed = z.object({ data: schema }).safeParse(body); // the { data } wrapper
  if (!parsed.success) {
    return { ok: false, error: { kind: "invalid", status: res.status } };
  }
  return { ok: true, data: parsed.data.data };
}
