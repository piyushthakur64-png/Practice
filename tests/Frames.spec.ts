import {test,expect,chromium} from '@playwright/test';


test('Frames', async ({page}) => {

    

    await page.goto('https://letcode.in/frame');

    const Framee = await page.frameLocator('iframe#firstFr');

    
    await Framee.locator("input[name = 'fname']").pressSequentially('Playwright',{delay : 200});
    const Name = await Framee.getByPlaceholder('Enter name').inputValue();
    console.log(Name);
    await expect(Framee.getByPlaceholder('Enter name')).toHaveValue('Playwright');
    await page.waitForTimeout(2000);

    //frame inside frame

    const Frames = await Framee.frameLocator("iframe[src = '/innerframe']");
    await Frames.getByPlaceholder('Enter email').fill('Playwright@gmail.com');
    const email = await Frames.getByPlaceholder('Enter email').inputValue();
    console.log(email);
    await expect(Frames.getByPlaceholder('Enter email')).toHaveValue('Playwright@gmail.com');

    await page.waitForTimeout(2000);

    console.log(await page.frames().length);

});




