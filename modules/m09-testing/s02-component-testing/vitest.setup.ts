// # jest-dom matchers, .env.test, cleanup

import "@testing-library/jest-dom/vitest";
import { loadEnvConfig } from "@next/env";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
loadEnvConfig(process.cwd()); // read .env.test the way Next.js does
afterEach(() => cleanup()); // unmount what each test rendered
