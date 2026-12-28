import {test,expect} from '@playwright/test';


test('End to End', async ({page}) => {
    //launch url
     await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //veriy logo
    await expect(page.getByAltText('orangehrm-logo').nth(1)).toBeVisible();
    
    
    
    //login to application
    await page.getByPlaceholder('Username').pressSequentially('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', {name : 'Login'}).click();
    await expect(page.getByRole('heading', {name : 'Dashboard'})).toBeVisible();

    //After Login

    //await page.locator("header[class='oxd-topbar']").click();
    
    await page.getByRole('link', {name : 'PIM'}).click();
    await expect(page.getByRole('heading', {name : 'PIM'})).toBeVisible();

    //2) Add Employee
    await page.getByRole('button', {name : 'Add'}).click();
    await expect(page.getByText('Employee Full Name')).toBeVisible();
    await page.getByRole('textbox', {name : 'First Name'}).fill('Ganesh');
    await page.getByRole('textbox', {name : 'Last Name'}).fill('Thakur');

    var empid = await page.locator('div.oxd-grid-2').locator('input');
    var emp = await empid.inputValue();
    console.log(emp);


    // var emp = await page.locator('div.oxd-input-group').filter({hasText : 'Employee Id'}).locator('.oxd-input oxd-input--active').inputValue();
    // console.log(emp);
    await page.getByRole('button',{name: 'Save'}).click();


    await page.waitForLoadState('load');
    //await expect(page.getByText('Successfully Saved')).toBeVisible();

    //Fill the employee details
    await page.getByRole('link', {name : 'PIM'}).click();
    //var em = await page.locator(".oxd-input-group")
    // .filter({has: page.locator('label',{hasText: 'Employee Id'})})
    // .locator('.oxd-input.oxd-input--active');
    const em = await page.locator('.oxd-input-group')
.filter({has:page.locator('label', {hasText :'Employee Id'})})
.locator('.oxd-input.oxd-input--active');
    await em.fill(emp);

    await page.getByRole('button', { name: 'Search' }).click()

    const NewRow = await page.locator('.oxd-table-card').filter({hasText: emp});

    await expect(NewRow).toBeVisible();
    await NewRow.first().click();

    await page.locator('.oxd-input-group')
.filter({has:page.locator('label', {hasText :"Driver's License Number"})})
.locator('.oxd-input.oxd-input--active').fill('DL4567');

 const LicenseDate = await page.locator('.oxd-input-group')
.filter({has:page.locator('label', {hasText :"License Expiry Date"})})
.getByPlaceholder('yyyy-dd-mm');

await LicenseDate.fill('2025-06-06');
await expect(LicenseDate).toHaveValue('2025-06-06');

//Another way to acces calender

 const DateofBirth = await page.locator('.oxd-input-group')
.filter({has:page.locator('label', {hasText :"Date of Birth"})});

await DateofBirth.click();

const year = '1997'
const dd =  '20'
const mm = 'September'

const DOB = await page.locator('.oxd-date-input-calendar');

await DOB.waitFor({state:'visible', timeout : 15000});
await DOB.getByText('2026').click();
await DOB.getByText(year).click();


await DOB.getByText('December').click();
await DOB.getByText(mm).click();

await DOB.getByText(dd).click();





    


});