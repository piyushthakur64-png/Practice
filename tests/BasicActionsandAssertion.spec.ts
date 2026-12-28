import {test,expect} from '@playwright/test';

test('Action and Assertion', async({page}) => {

    await page.goto('https://xqa.io/practice');
    await expect(page).toHaveURL('https://xqa.io/practice');

    // //validate page title partial and print the title

    console.log(await page.title());
    await expect(page).toHaveTitle(/ selenium, Cypress/i);

    //await page.getByRole('link', {name: 'Elements', exact: true}).click(); //exact true

    await page.getByRole('link', {name: 'Elements'}).nth(1).click(); //by index

    //first will input value in text box and then capture that value and print

    await expect(await page.getByRole('heading', {name : 'Text Box'}).nth(1)).toBeVisible();
    
    await page.getByRole('heading', {name : 'Text Box'}).nth(1).click();
    //await expect(page.locator('h2#text-2xl')).toHaveText('Text Box');
    

    await page.locator("input#userName").fill('TestUser');
    console.log(await page.locator("input#userName").inputValue());

    await expect(page.locator('input#userName')).toHaveValue('TestUser');

    await page.getByLabel('Email').pressSequentially('playwright@mail.com');

    await page.getByLabel('Current Address').pressSequentially('Test Address', {delay:100});
    await page.getByLabel('Permanent Address').pressSequentially('Test Permanent Address', {delay:100});


    await page.locator('#currentAddress').scrollIntoViewIfNeeded();
    await page.locator('#currentAddress').press('Control+A');
    await page.locator('#currentAddress').clear();

    await page.getByLabel('Permanent Address').dblclick();
    await page.waitForTimeout(2000);
    //await page.getByLabel('Permanent Address').press('Backspace'); // clear only single text
    await page.getByLabel('Permanent Address').clear();
    await page.waitForTimeout(2000);

    //validate what we have provided is empty or not
    await expect(page.locator('#currentAddress')).toBeEmpty();
    await expect(page.getByLabel('Permanent Address')).toBeEmpty();

    //enter the address again

    await (page.locator('#currentAddress').pressSequentially('Test Address', {delay:100}));
    await expect(page.locator('#currentAddress')).toHaveValue(/Test Address/i);

    await page.getByLabel('Permanent Address').pressSequentially('Test Address for testing');
    await expect(page.getByLabel('Permanent Address')).toHaveValue(/Test Address for testing/i);

    await page.locator('#submit').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    await page.locator('#submit').click();

    await page.waitForTimeout(2000);

    //locator chaining

    //console.log(await page.locator('id#output').locator('p').scrollIntoViewIfNeeded());

   console.log(await page.locator('div#output').locator('p').count());

    await page.waitForTimeout(2000);

    //print all data from output section

    const Name = await page.locator('div#output').locator('p').nth(0).textContent();
    console.log(Name);

    const Email  = await page.locator('div#output').locator('p').nth(1).textContent();
    console.log(Email);

    const CurrentAddress = await page.locator('div#output').locator('p').nth(2).textContent();
    console.log(CurrentAddress);

    const PermanentAddress = await page.locator('div#output').locator('p').nth(3).textContent();
    console.log(PermanentAddress);

    const completetag = await page.locator('div#output').locator('p').allTextContents();
    console.log(completetag);

    await expect(page.locator('div#output').locator('p').nth(2)).toContainText('Test Address');
});

