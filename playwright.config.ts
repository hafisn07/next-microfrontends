import { defineConfig, devices } from "@playwright/test";

// Two web servers: the store zone (:3001) and the host (:3000). The host is built
// with STORE_URL baked in (rewrites resolve their destination at build time for
// `next start`). Playwright waits for both before running the specs.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: "pnpm --filter store build && pnpm --filter store start",
      url: "http://localhost:3001/store",
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
    {
      command: "pnpm --filter host build && pnpm --filter host start",
      url: "http://localhost:3000",
      // `env` applies to BOTH build (bakes the rewrite destination) and start
      // (the remote-demo page reads STORE_URL at request time).
      env: { STORE_URL: "http://localhost:3001", HOST_URL: "http://localhost:3000" },
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  ],
});
