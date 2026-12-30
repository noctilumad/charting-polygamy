import { expect, test } from "@playwright/test"
import { DOE_FAMILY_CSV, UploadPage } from "./pages/UploadPage"

test("charts an uploaded CSV", async ({ page }) => {
    const upload = new UploadPage(page)
    await upload.goto()

    await upload.uploadFile(DOE_FAMILY_CSV)

    await expect(page.getByRole("heading", { level: 2, name: "John Doe" })).toBeVisible()
    const chart = page.getByTestId("plural-family-chart")
    await expect(chart).toBeVisible()
    await expect(chart).toContainText("Jane Doe")
    await expect(chart).toContainText("Ann Doe")
})

test("a share link opens the same chart", async ({ page }) => {
    const upload = new UploadPage(page)
    await upload.goto()
    await upload.uploadFile(DOE_FAMILY_CSV)

    const shareLink = await upload.copyShareLink()
    await page.goto(shareLink)

    await expect(page).toHaveURL(/\/chart\/shared\?data=/)
    await expect(page.getByRole("heading", { level: 2, name: "John Doe" })).toBeVisible()
    await expect(page.getByTestId("plural-family-chart")).toContainText("Mary Doe")
    await expect(page.getByText("This chart was generated with Charting Polygamy.")).toBeVisible()
})
