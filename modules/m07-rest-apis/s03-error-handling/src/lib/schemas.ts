// # Zod schemas: the API contract

import { z } from "zod";
// The contract with the status API, checked at runtime:
// TypeScript types disappear in the browser
export const ServiceStatusSchema = z.object({
  status: z.string(),
  metrics: z.array(z.object({ label: z.string(), value: z.string() })),
});
export type ServiceStatus = z.infer<typeof ServiceStatusSchema>;
// Our routes answer { data } or { error: { code, message } }, as in M07-S01
export const ErrorBodySchema = z.object({
  error: z.object({ code: z.string(), message: z.string() }),
});
