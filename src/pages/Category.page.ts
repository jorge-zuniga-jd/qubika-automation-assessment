import { BasePage } from './BasePage';

export class CategoryPage extends BasePage {

    private addButton = this.page.getByText(' Adicionar');
    private title = this.page.getByText('Tipos de categorías');
    private lastPageButton = this.page.locator('//li[contains(@class, "page-item ng-star-inserted")]/a').last();

    private get addCategoryDialog() {
        return {
            nameTextbox: this.page.locator('input[id="input-username"]'),
            isSubcategory: this.page.locator('label[for="customCheckMain"]'),
            parentCategoryDropdown: this.page.getByRole('combobox').locator('input'),
            cancelButton: this.page.getByText('Cancelar'),
            acceptButton: this.page.getByText('Aceptar')
        }
    }

    async validateUserIsOnCategoriesPage(): Promise<boolean> {
        return await this.isElementVisible(this.title);
    }

    async createCategory(name: string): Promise<void> {
        await this.clickElement(this.addButton);
        await this.fillTextBox(this.addCategoryDialog.nameTextbox, name);
        await this.clickElement(this.addCategoryDialog.acceptButton);
    }

    async createSubcategory(name: string, parentName: string): Promise<void> {
        await this.clickElement(this.addButton);
        await this.fillTextBox(this.addCategoryDialog.nameTextbox, name);
        await this.clickElement(this.addCategoryDialog.isSubcategory);
        await this.fillTextBox(this.addCategoryDialog.parentCategoryDropdown, parentName);
        await this.clickElement(this.page.locator(`//span[text()="${parentName}"]`));
        await this.clickElement(this.addCategoryDialog.acceptButton);
    }

    async isCategoryDisplayed(name: string): Promise<boolean> {
        await this.waitForNotVisible(this.addCategoryDialog.acceptButton);
        await this.clickElement(this.lastPageButton);
        await this.waitForVisible(this.page.getByText(name));
        return await this.isElementVisible(this.page.getByText(name));
    }

    async isSubCategoryDisplayed(name: string, parentName: string): Promise<boolean> {
        await this.waitForNotVisible(this.addCategoryDialog.acceptButton);
        await this.clickElement(this.lastPageButton);
        await this.waitForVisible(this.page.getByText(name).last());
        return await this.isElementVisible(this.page.getByText(name).last()) &&
            await this.isElementVisible(this.page.getByText(parentName).last());
    }
}