import {test,expect} from '@playwright/test';
import {LoginPage } from '../page/LoginPage';
import {PIM} from '../page/PIMPage';
import testdata from '../testdata/testdata.json' with { type: 'json' };
import{employeedetails} from '../Utils/Helper.ts'


test('FrameworkAddEmployee', { tag: '@smoke' }, async ({page}) =>{
    //test.setTimeout(90_000);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const Frame = new LoginPage(page)
    const pim = new PIM(page)
    const details = employeedetails.getDetails();
    //const managerpage = new PIM(page)
    await Frame.Login(testdata.validuser.username,testdata.validuser.password);
    await pim.PIMFlow(details.firstName,details.lastName);
});