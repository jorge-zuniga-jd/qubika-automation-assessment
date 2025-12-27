import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { AuthApi } from '../src/api/auth.api';
import { DashboardPage } from '../src/pages/Dashboard.page';
import { CategoryPage } from '../src/pages/Category.page';
import { generateUser } from '../src/utils/userGenerator';

test('Create new user through API and create Categories through UI', async ({ page, baseURL, request }) => {
    // Create user via API
    const authApi = new AuthApi(request);
    const user = generateUser();

    await authApi.registerUser(user.email, user.password);

    // Login via UI
    const login = new LoginPage(page);
    await login.navigateTo(baseURL || 'https://club-administration.qa.qubika.com/#/auth/login');
    await login.login(user.email, user.password);

    // Generic assertion: the app should navigate away from the login fragment upon success
    await expect(page).not.toHaveURL(/\/\#\/auth\/login/);

    // Validate user is logged in
    const dashboard = new DashboardPage(page);
    const isLoggedIn = await dashboard.validateUserIsLoggedIn();
    expect(isLoggedIn).toBeTruthy();
    
    // Navigate to Categories page
    await dashboard.goToCategories();
    const categoryPage = new CategoryPage(page);
    const isOnCategoriesPage = await categoryPage.validateUserIsOnCategoriesPage();
    expect(isOnCategoriesPage).toBeTruthy();

    // Create a new category
    await categoryPage.createCategory(user.category);

    // Validate the new category appears in the list
    const categoryExists = await categoryPage.isCategoryDisplayed(user.category);
    expect(categoryExists).toBeTruthy();

    // Create a new subcategory under the previously created category
    await categoryPage.createSubcategory(user.subCategory, user.category);

    // Validate the new subcategory appears in the list
    const subCategoryExists = await categoryPage.isSubCategoryDisplayed(user.subCategory, user.category);
    expect(subCategoryExists).toBeTruthy();
});
