import { Page } from 'playwright';

export class HomePage {
    constructor(private page: Page) { }

    async navigateTo() {
        await this.page.goto('https://example.com');
    }

    async clickButton(selector: string) {
        await this.page.click(selector);
    }

    async fillForm(selector: string, value: string) {
        await this.page.fill(selector, value);
    }

    async getText(selector: string) {
        return await this.page.textContent(selector);
    }
}