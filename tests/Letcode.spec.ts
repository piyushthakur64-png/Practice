import {test,expect} from '@playwright/test';


test('Letcode', async ({page}) => {
    await page.goto('https://letcode.in/elements', {waitUntil: 'domcontentloaded'});
    await page.locator("input[name='username']").fill('ortonikc');
    await page.locator('button#search').click();
    await expect(page.locator('button#search')).toBeEnabled({timeout:5000});
    await page.waitForLoadState('load');

    let results = page.locator('div.space-y-3').locator('div.space-y-1').locator('h4');
    //await results.waitFor({state : 'visible', timeout : 50000});
    console.log(await results.count());

    await expect(page.getByAltText('User avatar')).toBeVisible();
    var username = await page.getByRole('heading', {name: 'Koushik Chatterjee'}).textContent();
    console.log(username);

    
    var details = await page.locator("div[class = 'flex-1 space-y-2']").locator('p').allTextContents();
    console.log(details);

  
});