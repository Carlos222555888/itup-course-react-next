// # fetch + retries + fallback for one service

"use client";
import { useEffect, useState } from "react";
import { loadLastKnown, saveLastKnown, type LastKnown } from "@/lib/last-known";
import { withRetry } from "@/lib/retry";
import { safeFetch, type FetchError } from "@/lib/safe-fetch";
import { ServiceStatusSchema, type ServiceStatus } from "@/lib/schemas";
export type StatusState =
  | { status: "success"; data: ServiceStatus; updatedAt: number }
  | { status: "error"; error: FetchError; lastKnown?: LastKnown };
export function useServiceStatus(service: string, force?: string | null) {
  const query = force ? `?force=${encodeURIComponent(force)}` : "";
  const url = `/api/status/${service}${query}`;
  const [reloads, setReloads] = useState(0);
  const requestKey = `${url}#${reloads}`; // a new key starts a new request
  const [result, setResult] = useState<{
    key: string;
    state: StatusState;
  } | null>(null);
  const [retry, setRetry] = useState<{ key: string; attempt: number } | null>(
    null,
  );
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const done = (state: StatusState) => setResult({ key: requestKey, state });
    withRetry(() => safeFetch(url, ServiceStatusSchema, { signal }), {
      signal,
      onRetry: (attempt) => setRetry({ key: requestKey, attempt }),
    })
      .then((res) => {
        if (res.ok) {
          saveLastKnown(service, res.data);
          done({ status: "success", data: res.data, updatedAt: Date.now() });
        } else {
          done({
            status: "error",
            error: res.error,
            lastKnown: loadLastKnown(service),
          });
        }
      })
      .catch((err) => {
        // Aborted: the card unmounted, or a newer request replaced this one
        if (!signal.aborted) throw err;
      });
    return () => controller.abort();
  }, [requestKey, url, service]);
  // Derived: no setState is needed when a request starts
  const loading = result?.key !== requestKey;
  return {
    loading,
    state: loading ? null : result.state,
    attempt: retry?.key === requestKey ? retry.attempt : 0,
    reload: () => setReloads((n) => n + 1),
  };
}
