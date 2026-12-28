import {test, expect} from '@playwright/test';

test('SwagLabs', async({page}) => {

    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await page.locator("input[placeholder='Username']").fill('standard_user');
    await page.locator("input#password").fill('secret_sauce');
    await page.getByTestId('login-button').click();
    //await expect(page.getByText('Products')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    //title should have Product in DOM
    await expect(page.locator('.title')).toHaveText('Products');
});