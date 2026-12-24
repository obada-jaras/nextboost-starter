import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3187";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL, launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL } },
  webServer: { command: "bun run start --hostname 127.0.0.1 --port 3187", url: baseURL },
});
