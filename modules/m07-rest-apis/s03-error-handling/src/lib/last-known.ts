// # last successful status in localStorage

import { z } from "zod";
import { ServiceStatusSchema, type ServiceStatus } from "./schemas";
// The last successful status of each service, kept in localStorage as a fallback
const LastKnownSchema = z.object({
  data: ServiceStatusSchema,
  savedAt: z.number(),
});
export type LastKnown = z.infer<typeof LastKnownSchema>;
const key = (service: string) => `status:${service}`;
export function saveLastKnown(service: string, data: ServiceStatus) {
  try {
    localStorage.setItem(
      key(service),
      JSON.stringify({ data, savedAt: Date.now() }),
    );
  } catch {
    // storage full or disabled: we just won't have a fallback
  }
}
export function loadLastKnown(service: string): LastKnown | undefined {
  try {
    const raw = localStorage.getItem(key(service));
    const parsed = LastKnownSchema.safeParse(raw ? JSON.parse(raw) : undefined);
    return parsed.success ? parsed.data : undefined; // corrupted or old: ignore it
  } catch {
    return undefined;
  }
}
