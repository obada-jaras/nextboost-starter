import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3187";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  testIgnore: "**/*.auth.spec.ts",
  projects: [
    { name: "chromium" },
    {
      name: "mobile-webkit",
      use: { browserName: "webkit", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  use: { baseURL, trace: "retain-on-failure", launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL } },
  webServer: { command: "bun run start --hostname 127.0.0.1 --port 3187", url: baseURL },
});
