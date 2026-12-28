import {test,expect} from '@playwright/test';


test('Simple', async({page}) => {

    await page.goto('https://letcode.in/alert');

    
    //listerner


    page.on('dialog', async dialog => {

        dialog.accept();
        console.log(dialog.type());
        console.log(dialog.message());

    });

    await page.getByRole('button', {name: 'Simple Alert'}).click();

});

test('Confrimation Alert', async({page})=>{

     await page.goto('https://letcode.in/alert');

     //listerner


     page.on('dialog', async dialog => {


        console.log(dialog.type());
        console.log(dialog.message());
        dialog.accept();


     });

     await page.getByRole('button', {name: 'Confirm Alert'}).click();
});

test('Prompt Alert', async({page}) =>{
    await page.goto('https://letcode.in/alert');
    
    //listener

    page.on('dialog', async dialog => {
       console.log(dialog.type());
       console.log(dialog.message());
       await dialog.accept('Playwright Test');
    });
    await page.getByRole('button', {name: 'Prompt Alert'}).click();

});

test.only('Modal Alert', async ({page}) =>{

    await page.goto('https://letcode.in/alert');
    await page.getByRole('button', {name: 'Modern Alert'}).click();
    console.log(await page.locator('div.modal-content').textContent());
    await page.locator('button.modal-close').click();

    await page.waitForTimeout(2000);

});

