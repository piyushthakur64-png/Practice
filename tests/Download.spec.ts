import {test} from '@playwright/test';


test('Download', async ({page}) =>{

    await page.goto('https://letcode.in/file');
    

    const [download] = await Promise.all([


        page.waitForEvent('download'),
        await page.getByRole('link', {name : 'Download Excel'}).click()
    ]);

    await download.saveAs('.download/Excelexcel.xlsx');
});