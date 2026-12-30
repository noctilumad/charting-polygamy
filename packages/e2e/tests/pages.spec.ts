import { expect, test } from "@playwright/test"

test("home page links to the gallery", async ({ page }) => {
    await page.goto("./")
    await expect(page.getByRole("heading", { level: 1, name: /plural family/ })).toBeVisible()

    await page.getByRole("navigation").getByRole("link", { name: "Gallery" }).click()

    await expect(page).toHaveURL(/\/gallery$/)
    await expect(page.getByRole("heading", { name: "Pre-baked charts of well-documented patriarchs." })).toBeVisible()
})

test("instructions page leads to the upload page", async ({ page }) => {
    await page.goto("chart/instructions")
    await expect(page.getByRole("heading", { name: "How to use this tool" })).toBeVisible()
    await expect(page.getByRole("heading", { name: "How to read a chart" })).toBeVisible()

    await page.getByRole("link", { name: "Upload a File" }).click()

    await expect(page.getByRole("heading", { name: "Chart your own tree." })).toBeVisible()
})

test("about page renders its markdown post", async ({ page }) => {
    await page.goto("./")

    await page.getByRole("navigation").getByRole("link", { name: "About" }).click()

    await expect(page.getByRole("heading", { name: "My Inspiration" })).toBeVisible()
})
