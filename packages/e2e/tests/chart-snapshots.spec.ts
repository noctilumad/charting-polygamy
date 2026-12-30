import { expect, test, type Locator, type Page } from "@playwright/test"
import { GalleryPage } from "./pages/GalleryPage"
import { DOE_FAMILY_CSV, UploadPage } from "./pages/UploadPage"

// Image snapshots of the chart itself, compared with baselines rendered in CI's Playwright image
// (see README.md to update them). The chart has no clock- or random-dependent parts, so nothing is masked.
async function expectChartToMatchSnapshot(page: Page, chart: Locator, name: string) {
    await expect(chart).toBeVisible()
    await page.evaluate(async () => {
        await document.fonts.ready
    })
    // keep hover tooltips out of the picture
    await page.mouse.move(0, 0)
    await expect(chart).toHaveScreenshot(name, {
        animations: "disabled",
        // tolerates anti-aliasing noise; a moved or resized bar changes more than 0.2% of the chart
        maxDiffPixelRatio: 0.002,
    })
}

test("pre-baked chart matches its snapshot", async ({ page, isMobile }) => {
    const gallery = new GalleryPage(page)
    await gallery.goto()
    if (isMobile) {
        // this chart only fits a phone in landscape (see gallery.spec.ts)
        const portrait = page.viewportSize() ?? { width: 0, height: 0 }
        await page.setViewportSize({ width: portrait.height, height: portrait.width })
    }

    const chart = await gallery.openChart("Parley P. Pratt")

    await expectChartToMatchSnapshot(page, chart, "parley-p-pratt.png")
})

test("uploaded chart matches its snapshot", async ({ page }) => {
    const upload = new UploadPage(page)
    await upload.goto()

    await upload.uploadFile(DOE_FAMILY_CSV)

    await expectChartToMatchSnapshot(page, page.getByTestId("plural-family-chart"), "doe-family.png")
})
