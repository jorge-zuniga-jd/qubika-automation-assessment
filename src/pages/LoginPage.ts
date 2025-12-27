import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    private emailInput = this.page.locator('input[formcontrolname="email"]');
    private passwordInput = this.page.locator('input[formcontrolname="password"]');
    private loginButton = this.page.getByText('Autenticar');

    async validateLoginPage(): Promise<boolean> {
        return await this.isElementVisible(this.emailInput)
            && await this.isElementVisible(this.passwordInput)
            && await this.isElementVisible(this.loginButton);
    }

    async login(email: string, password: string): Promise<void> {
        await this.fillTextBox(this.emailInput, email);
        await this.fillTextBox(this.passwordInput, password);
        await this.clickElement(this.loginButton);
    }
}
