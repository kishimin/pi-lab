import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./acceptance",
  testMatch: ["share-message.medium.test.ts", "shared-result-page.medium.test.ts", "share-fallback.medium.test.ts", "pi-message-effects.medium.test.ts", "i18n-message.medium.test.ts"],
  use: { baseURL: "http://localhost:5173", ...devices["Desktop Chrome"] },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npm run dev", url: "http://localhost:5173", reuseExistingServer: !process.env.CI },
});
