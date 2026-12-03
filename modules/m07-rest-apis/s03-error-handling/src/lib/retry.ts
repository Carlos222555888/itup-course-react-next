// # isRetryable(), retryDelay(), withRetry()

import type { FetchError, Result } from "./safe-fetch";
// Network errors, timeouts, 429 and 5xx may work on a second try;
// other 4xx and invalid data won't
export function isRetryable(error: FetchError) {
  if (error.kind === "network" || error.kind === "timeout") return true;
  if (error.kind !== "http") return false;
  return error.status === 429 || (error.status >= 500 && error.status !== 501);
}
// 1 s, 2 s, 4 s plus up to 30% jitter - or what the server asked for with Retry-After
export function retryDelay(attempt: number, error: FetchError) {
  if (error.kind === "http" && error.retryAfterMs) return error.retryAfterMs;
  const base = 1000 * 2 ** attempt;
  return base + Math.random() * 0.3 * base;
}
function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}
interface RetryOptions {
  maxRetries?: number;
  signal?: AbortSignal;
  onRetry?: (attempt: number, delayMs: number, error: FetchError) => void;
}
export async function withRetry<T>(
  operation: () => Promise<Result<T>>,
  { maxRetries = 3, signal, onRetry }: RetryOptions = {},
): Promise<Result<T>> {
  let result = await operation();
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    if (result.ok || !isRetryable(result.error)) break;
    const delay = retryDelay(attempt, result.error);
    onRetry?.(attempt + 1, delay, result.error);
    await sleep(delay, signal);
    result = await operation();
  }
  return result;
}
