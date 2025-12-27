import { Page, expect } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(path: string) {
        await this.page.goto(path);
    }

    async isElementVisible(locator: ReturnType<Page['locator']>): Promise<boolean> {
        return await locator.isVisible();
    }

    async waitForNotVisible(locator: ReturnType<Page['locator']>): Promise<void> {
        await locator.waitFor({ state: 'hidden' });
    }

    async waitForVisible(locator: ReturnType<Page['locator']>): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    async fillTextBox(locator: ReturnType<Page['locator']>, text: string): Promise<void> {
        await locator.fill(text);
    }

    async clickElement(locator: ReturnType<Page['locator']>): Promise<void> {
        await locator.click();
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async validateCurrentURL(url: string): Promise<boolean> {
        try{
            await this.page.waitForLoadState('load');
            const currentUrl = await this.getCurrentUrl();
            return currentUrl.includes(url);
        } catch (error) {
            console.error('Error checking if user is on Employer Services page:', error);
            return false;
        }
    }
}