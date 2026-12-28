import {test,expect} from '@playwright/test';


test('Child Window Handle', async ({page,context}) =>{

    await page.goto('https://letcode.in/window');

    const [newPage] = await Promise.all ([

        context.waitForEvent('page'),
        await page.locator('button#home').click()
    ]);

    await newPage.waitForLoadState();
    console.log(await newPage.url());

    await newPage.getByRole('link', {name : 'Contact'}).nth(0).click();
    await expect(newPage.getByRole('heading', {name : 'Koushik Chatterjee'})).toBeVisible();


    await newPage.getByRole('link', {name : 'Buy me a Coffee'}).scrollIntoViewIfNeeded();
    await newPage.mouse.wheel(0, 400);
    
    await page.waitForTimeout(2000);

    //bring page

    await page.bringToFront();
    await expect(page).toHaveURL('https://letcode.in/window');

    await newPage.close();

    await page.waitForTimeout(2000);

});