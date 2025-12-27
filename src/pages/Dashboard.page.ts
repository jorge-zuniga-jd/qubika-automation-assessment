import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

    private dashboardLink = this.page.locator('//a[text()=" Dashboard "]');
    private categoriesLink = this.page.locator('//a[text()=" Tipos de Categorias "]');

    async validateUserIsLoggedIn(): Promise<boolean> {
        return await this.isElementVisible(this.dashboardLink);
    }

    async goToCategories(): Promise<void> {
        await this.clickElement(this.categoriesLink);
    }
}