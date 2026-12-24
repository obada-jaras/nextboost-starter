import { defineConfig } from "@playwright/test";
import config from "./playwright.config";
export default defineConfig({
  ...config,
  testMatch: "**/*.auth.spec.ts",
  testIgnore: [],
  projects: [{ name: "clerk" }],
  use: { baseURL: config.use?.baseURL, trace: "off" },
});
