//# fetchJson(): timeout, retries, UpstreamError

// Calls an external API from the server: a timeout, and retries for transient failures
export class UpstreamError extends Error {
  constructor(
    message: string,
    // HTTP status from the external API (0 = network error, 504 = timeout)
    public status: number,
  ) {
    super(message);
    this.name = "UpstreamError";
  }
}
interface FetchJsonOptions {
  retries?: number; // extra attempts after the first one
  timeoutMs?: number;
}
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
// Network errors, timeouts, 429 and 5xx may work on a second try; other 4xx won't
function isTransient(status: number) {
  return status === 0 || status === 504 || status === 429 || status >= 500;
}
export async function fetchJson<T>(
  url: string,
  { retries = 2, timeoutMs = 3000 }: FetchJsonOptions = {},
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) {
        throw new UpstreamError(
          `External API answered ${res.status}`,
          res.status,
        );
      }
      return (await res.json()) as T;
    } catch (err) {
      const error =
        err instanceof UpstreamError
          ? err
          : err instanceof DOMException && err.name === "TimeoutError"
            ? new UpstreamError("External API timed out", 504)
            : new UpstreamError("External API unreachable", 0);
      if (attempt >= retries || !isTransient(error.status)) throw error;
      const delay = 300 * 2 ** attempt; // 300 ms, 600 ms, ... (exponential backoff)
      console.warn(
        `[upstream] ${error.message} - retry ${attempt + 1} in ${delay} ms`,
      );
      await sleep(delay);
    }
  }
}
