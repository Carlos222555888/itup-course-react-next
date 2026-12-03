//# SWR fetcher, ApiError

import type { ErrorCode } from "@/lib/api-response";
export type ClientErrorCode = ErrorCode | "NETWORK" | "UNKNOWN";
// What SWR receives when a request fails: the status and code from our API
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number, // 0 = the request never reached our server
    public code: ClientErrorCode,
  ) {
    super(message);
    this.name = "ApiError";
  }
}
// The SWR fetcher: fetch() only rejects on network errors, so check res.ok ourselves
export async function fetcher<T>(url: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new ApiError("Network error", 0, "NETWORK");
  }
  const body = await res.json().catch(() => null); // an error page may not be JSON
  if (!res.ok) {
    throw new ApiError(
      body?.error?.message ?? `Request failed (${res.status})`,
      res.status,
      body?.error?.code ?? "UNKNOWN",
    );
  }
  return body.data as T;
}
