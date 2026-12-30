import { defineConfig, devices } from "@playwright/test"

const PORT = 3100
const LOCAL_URL = `http://localhost:${PORT}/charting-polygamy/`

export default defineConfig({
    testDir: "./tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: process.env.CI ? [["line"], ["html", { open: "never" }]] : "html",

    use: {
        // keep the trailing slash: specs navigate with relative paths ("gallery") under the basePath
        baseURL: process.env.BASE_URL ?? LOCAL_URL,
        trace: "on-first-retry",
        // the "Share This Graph" button writes the link to the clipboard
        permissions: ["clipboard-read", "clipboard-write"],
    },

    // serves the already-built static export; run `pnpm --filter ui build` first
    webServer: process.env.BASE_URL
        ? undefined
        : { command: `node serve-export.mjs ${PORT}`, url: LOCAL_URL, reuseExistingServer: !process.env.CI },

    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
        { name: "mobile-android", use: { ...devices["Pixel 7"] } },
    ],
})
