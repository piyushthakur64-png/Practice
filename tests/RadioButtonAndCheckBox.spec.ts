import {test,expect} from '@playwright/test';

test('RadioButton', async({page}) => {

    await page.goto('https://letcode.in/radio');

    await page.locator('#yes').check();

    const ischecked = await page.locator('#yes').isChecked();
    console.log(ischecked);

await expect(page.locator('#yes')).toBeChecked();

await page.locator('#no').check();

const ischeckedNo = await page.locator('#no').isChecked();
console.log(ischeckedNo);

await expect(page.locator('#no')).toBeChecked();


});

test.only ('checkbox', async({page}) =>
{

    await page.goto('https://letcode.in/radio');

    const disabled = await page.getByLabel('Maybe').isDisabled();
    console.log(disabled);
    await expect(page.getByLabel('Maybe')).toBeDisabled();

    await page.getByRole('checkbox', {name: 'Remember me'}).check();

    const check = await page.getByRole('checkbox', {name: 'Remember me'}).isChecked();
    console.log(check);

    await expect(await page.getByRole('checkbox', {name: 'Remember me'})).toBeChecked();

    //uncheck

    await page.getByRole('checkbox', {name: 'Remember me'}).uncheck();

    const uncheck = await page.getByRole('checkbox', {name: 'Remember me'}).isChecked();
    console.log(uncheck);

    await expect(await page.getByRole('checkbox', {name: 'Remember me'})).not.toBeChecked();

    await page.getByLabel('I agree to the').check();
    const checkbox = await page.getByLabel('I agree to the').isChecked();
    console.log(checkbox);
    await expect(page.getByLabel('I agree to the')).toBeChecked();

    await page.waitForTimeout(2000);


});