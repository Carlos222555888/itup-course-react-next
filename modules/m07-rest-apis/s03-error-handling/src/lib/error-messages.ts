// # failure -> title, message, canRetry

import { isRetryable } from "./retry";
import type { FetchError } from "./safe-fetch";
export interface ErrorMessage {
  title: string;
  message: string;
  canRetry: boolean; // same rule as the automatic retries
}
function text(error: FetchError): [title: string, message: string] {
  switch (error.kind) {
    case "network":
      return [
        "Connection problem",
        "Check your internet connection and try again.",
      ];
    case "timeout":
      return ["Request timed out", "The service took too long to answer."];
    case "invalid":
      return [
        "Unexpected response",
        "The service sent data we could not read.",
      ];
    case "http":
      if (error.status === 429) {
        const seconds = Math.ceil((error.retryAfterMs ?? 5000) / 1000);
        return [
          "Too many requests",
          `Wait ${seconds} seconds before trying again.`,
        ];
      }
      if (error.status === 401 || error.status === 403) {
        return ["No access", error.message ?? "You may not see this service."];
      }
      if (error.status === 404) {
        return [
          "Not found",
          error.message ?? "This service has no status data.",
        ];
      }
      if (error.status >= 500) {
        return [
          "Service temporarily down",
          "The service failed. Try again soon.",
        ];
      }
      return [
        "Request rejected",
        error.message ?? "The request was not valid.",
      ];
  }
}
export function describeError(error: FetchError): ErrorMessage {
  const [title, message] = text(error);
  return { title, message, canRetry: isRetryable(error) };
}
