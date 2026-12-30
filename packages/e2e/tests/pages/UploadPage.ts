import { expect, type Page } from "@playwright/test"
import { join } from "node:path"

/** A made-up family (John Doe and three wives) in the CSV format from the csv-instructions post. */
export const DOE_FAMILY_CSV = join(import.meta.dirname, "../fixtures/doe-family.csv")

export class UploadPage {
    constructor(private readonly page: Page) {}

    async goto() {
        await this.page.goto("chart/upload")
    }

    async uploadFile(path: string) {
        const fileChooser = this.page.waitForEvent("filechooser")
        await this.page.getByRole("button", { name: "Choose file" }).click()
        await (await fileChooser).setFiles(path)
    }

    /** Clicks "Share This Graph" and returns the link it copied to the clipboard. */
    async copyShareLink() {
        await this.page.getByRole("button", { name: "Share This Graph" }).click()
        await expect(this.page.getByRole("button", { name: "URL Copied!" })).toBeVisible()
        return this.page.evaluate(() => navigator.clipboard.readText())
    }
}
