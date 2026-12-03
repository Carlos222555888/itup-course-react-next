//# error code -> message for the user

import type { ApiError } from "@/lib/fetcher";
interface ErrorMessage {
  title: string;
  message: string;
  canRetry: boolean; // show a "Try again" button?
}
// Decide on the code and status, never on the text of the message
export function getErrorMessage(error: ApiError): ErrorMessage {
  switch (error.code) {
    case "NETWORK":
      return {
        title: "Connection problem",
        message: "Check your internet connection and try again.",
        canRetry: true,
      };
    case "BAD_REQUEST":
      return {
        title: "Invalid request",
        message: error.message,
        canRetry: false,
      };
    case "NOT_FOUND":
      return { title: "Not found", message: error.message, canRetry: false };
    case "UPSTREAM_TIMEOUT":
      return {
        title: "Weather service is slow",
        message: "It did not answer in time. Try again in a moment.",
        canRetry: true,
      };
    default:
      return {
        title: "Weather service unavailable",
        message: "Please try again in a few minutes.",
        canRetry: true,
      };
  }
}
