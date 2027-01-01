import {test,expect} from '@playwright/test'
import{LoginPage} from '../page/LoginPage'
import testdata from '../testdata/testdata.json'  with { type: 'json' };
import { exceldata } from '../Utils/Excel';
test('Framework Login', { tag: '@smoke' }, async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

const Frame = new LoginPage(page)

await Frame.Login(testdata.validuser.username,testdata.validuser.password);

});

test('Invalid', { tag: '@smoke' }, async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //screenshot
    await page.waitForTimeout(2000);

    await page.screenshot({path:'screenshots/loginImage.png'});


    const invalid = new LoginPage(page)
    const data = exceldata.getData('./testdata/ExcelData.xlsx','InvalidCredential',0);
    await invalid.InvalidLogin(data.InvalidUsername,data.InvalidPassword);
    console.log('invalid data=' +data.InvalidUsername);
});


test('Required', { tag: '@smoke' }, async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const RequireFields = new LoginPage(page)
    await RequireFields.required();
});