//# useSWR with polling and retries

"use client";
import useSWR from "swr";
import { fetcher, type ApiError } from "@/lib/fetcher";
import type { DashboardData } from "@/app/api/dashboard/route";
export const REFRESH_MS = 60_000; // matches the server cache (revalidate: 60 s)
// Calls our proxy route - never Open-Meteo directly
export function useDashboard(cities: string[]) {
  const key =
    cities.length > 0
      ? `/api/dashboard?cities=${encodeURIComponent(cities.join(","))}`
      : null;
  return useSWR<DashboardData, ApiError>(key, fetcher, {
    refreshInterval: REFRESH_MS, // polling (paused while the tab is hidden)
    keepPreviousData: true, // keep the old cards on screen while a new city list loads
    // SWR retries failed requests by default: skip 4xx (retrying won't help)
    // and stop after 3 tries
    onErrorRetry: (error, _key, _config, revalidate, { retryCount }) => {
      if (error.status >= 400 && error.status < 500) return;
      if (retryCount >= 3) return;
      const delay = 2000 * 2 ** retryCount; // 2 s, 4 s, 8 s
      setTimeout(() => revalidate({ retryCount }), delay);
    },
  });
}
