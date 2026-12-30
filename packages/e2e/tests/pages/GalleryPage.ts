import type { Page } from "@playwright/test"

export class GalleryPage {
    constructor(private readonly page: Page) {}

    async goto() {
        await this.page.goto("gallery")
    }

    /** Expands a patriarch's row and returns his chart. */
    async openChart(name: string) {
        await this.page.getByRole("button", { name }).click()
        return this.page.getByTestId("plural-family-chart")
    }
}
