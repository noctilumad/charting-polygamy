import { expect, test } from "@playwright/test"
import { GalleryPage } from "./pages/GalleryPage"

test("opens a pre-baked chart from the gallery", async ({ page, isMobile }) => {
    const gallery = new GalleryPage(page)
    await gallery.goto()

    const chart = await gallery.openChart("Parley P. Pratt")

    if (isMobile) {
        // long wife names don't fit a portrait phone; the app asks for landscape (see issue #27)
        await expect(page.getByText("try landscape if on mobile")).toBeVisible()
        const portrait = page.viewportSize() ?? { width: 0, height: 0 }
        await page.setViewportSize({ width: portrait.height, height: portrait.width })
    }
    await expect(chart).toBeVisible()
    await expect(chart).toContainText("Mary Ann Frost")
})
