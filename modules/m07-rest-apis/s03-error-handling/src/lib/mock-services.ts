// # the four mock services and their scenarios
// Mock services: every request picks a weighted-random scenario,
// so the dashboard meets every kind of failure
export type Scenario =
  | { kind: "ok" }
  | { kind: "error"; status: number; code: string; message: string }
  | { kind: "html" } // an HTML error page instead of JSON (a crashed server or a proxy)
  | { kind: "bad-shape" } // 200, but the JSON doesn't match the contract
  | { kind: "slow" }; // answers after 15 s: the client should give up first
interface Service {
  status: string;
  metrics: () => { label: string; value: string }[];
  scenarios: [weight: number, scenario: Scenario][];
}
const ok: Scenario = { kind: "ok" };
const error = (status: number, code: string, message: string): Scenario => ({
  kind: "error",
  status,
  code,
  message,
});
const random = (min: number, max: number) =>
  String(Math.floor(min + Math.random() * (max - min)));
export const services: Record<string, Service> = {
  database: {
    status: "Healthy",
    metrics: () => [
      { label: "Uptime", value: "99.9%" },
      { label: "Connections", value: random(20, 120) },
      { label: "Version", value: "16.4" },
    ],
    scenarios: [
      [60, ok],
      [10, error(500, "DB_POOL_EXHAUSTED", "Connection pool exhausted")],
      [10, error(503, "DB_UNAVAILABLE", "Database is restarting")],
      [
        5,
        error(401, "DB_UNAUTHORIZED", "Not allowed to read database metrics"),
      ],
      [
        5,
        error(429, "DB_RATE_LIMITED", "Too many requests to the database API"),
      ],
      [10, { kind: "html" }],
    ],
  },
  "api-gateway": {
    status: "Operational",
    metrics: () => [
      { label: "Response time", value: `${random(50, 400)} ms` },
      { label: "Requests/min", value: random(1000, 6000) },
      { label: "Error rate", value: "0.2%" },
    ],
    scenarios: [
      [65, ok],
      [10, error(429, "RATE_LIMIT_EXCEEDED", "API rate limit exceeded")],
      [8, error(504, "GATEWAY_TIMEOUT", "Gateway timeout")],
      [7, error(503, "SERVICE_UNAVAILABLE", "Service temporarily unavailable")],
      [5, error(403, "INVALID_API_KEY", "Invalid API key")],
      [5, { kind: "slow" }],
    ],
  },
  cache: {
    status: "Running",
    metrics: () => [
      { label: "Hit rate", value: `${random(75, 95)}%` },
      { label: "Memory", value: `${random(1, 4)} GB` },
      { label: "Keys", value: random(5000, 15000) },
    ],
    scenarios: [
      [70, ok],
      [10, error(500, "CACHE_OOM", "Cache server out of memory")],
      [10, error(502, "CACHE_UNREACHABLE", "Cache cluster unreachable")],
      [
        4,
        error(404, "CACHE_STATS_NOT_FOUND", "Cache statistics not available"),
      ],
      [6, { kind: "bad-shape" }],
    ],
  },
  storage: {
    status: "Available",
    metrics: () => [
      { label: "Used", value: `${random(30, 90)}%` },
      { label: "Free", value: `${random(50, 500)} GB` },
      { label: "IOPS", value: random(200, 1500) },
    ],
    scenarios: [
      [60, ok],
      [10, error(503, "STORAGE_UNAVAILABLE", "Storage system unavailable")],
      [8, error(500, "STORAGE_IO_ERROR", "Disk I/O error")],
      [7, error(504, "STORAGE_TIMEOUT", "Storage API timeout")],
      [5, error(404, "STORAGE_NOT_FOUND", "Storage metrics not found")],
      [
        5,
        error(400, "STORAGE_BAD_REQUEST", "Invalid storage query parameters"),
      ],
      [5, { kind: "slow" }],
    ],
  },
};
// Testing aid: ?force=503 always returns that scenario
// (ok, html, bad-shape, slow, 400, 401, 403, 404, 429, 500, 502, 503, 504)
export const forced: Record<string, Scenario> = {
  ok,
  html: { kind: "html" },
  "bad-shape": { kind: "bad-shape" },
  slow: { kind: "slow" },
  400: error(400, "BAD_REQUEST", "Invalid query parameters"),
  401: error(401, "UNAUTHORIZED", "Not allowed to read these metrics"),
  403: error(403, "FORBIDDEN", "Invalid API key"),
  404: error(404, "NOT_FOUND", "Metrics not found"),
  429: error(429, "RATE_LIMITED", "Too many requests"),
  500: error(500, "INTERNAL_ERROR", "Internal server error"),
  502: error(502, "BAD_GATEWAY", "Upstream unreachable"),
  503: error(503, "UNAVAILABLE", "Service unavailable"),
  504: error(504, "GATEWAY_TIMEOUT", "Gateway timeout"),
};
export function pickScenario(scenarios: Service["scenarios"]): Scenario {
  let roll =
    Math.random() * scenarios.reduce((sum, [weight]) => sum + weight, 0);
  for (const [weight, scenario] of scenarios) {
    roll -= weight;
    if (roll <= 0) return scenario;
  }
  return scenarios[0][1];
}
