import {test,expect} from '@playwright/test';

test('Handle Static Dropdown', async({page}) => {

await page.goto('https://letcode.in/dropdowns');
await expect(page.getByRole('heading', {name: 'Dropdown'})).toBeVisible();

//Select By Value
await page.locator('#fruits').selectOption({value: '0'});
await expect(page.getByText('You have selected Apple')).toBeVisible();

//select By Text

await page.locator('#fruits').selectOption('Orange');
await expect(page.getByText('You have selected Orange')).toBeVisible();

//select By Label

await page.locator('#fruits').selectOption({label: 'Mango'});
await expect(page.getByText('You have selected Mango')).toBeVisible();

//Select By Index

await page.locator('#fruits').selectOption({index:5});

await expect(page.getByText('You have selected Pine Apple')).toBeVisible();

await page.waitForTimeout(2000);


});

//multiple select

test('Multiple Select',async({page}) => {

    
    //select by value

await page.goto('https://letcode.in/dropdowns');

await page.locator('#superheros').selectOption(['am', 'aq', 'ta', 'bt']);

await expect(page.getByText('You have selected Ant-Man, Aquaman, The Avengers, Batman')).toBeVisible();


//select by text

await page.locator('#superheros').selectOption(['Ant-Man','Aquaman','The Avengers','Batman']);

await expect(page.getByText('You have selected Ant-Man, Aquaman, The Avengers, Batman')).toBeVisible();

//select By label

await page.locator('#superheros').selectOption([{label: 'Ant-Man'},{label: 'Aquaman'},{label: 'The Avengers'},{label: 'Batman'}]);

await expect(page.getByText('You have selected Ant-Man, Aquaman, The Avengers, Batman')).toBeVisible();

// select by index

await page.locator('#superheros').selectOption([{index: 0},{index: 2},{index: 4},{index: 5}]);

await expect(page.getByText('You have selected Ant-Man, The Avengers, Batwoman, Black Panther')).toBeVisible();

await page.waitForTimeout(2000);




});

test('Select Last Language', async({page}) => {

    await page.goto('https://letcode.in/dropdowns');

    const dropdown = page.locator('#lang');

    const number = await dropdown.locator('option').allTextContents();
    console.log(number);

    const number5 = await dropdown.locator('option').count();
    console.log(number5);

    dropdown.selectOption({index: number5-1});

    await expect(page.getByText('You have selected C#')).toBeVisible();

    

    // const language = await page.locator('#lang').locator('option').allTextContents();
    // console.log(language);

    await page.waitForTimeout(2000);





});




test.only ('Dynamic Dropdown', async({page}) => {

    await page.goto('https://www.wikipedia.org/');
    await page.locator('input#searchInput').fill('India');
   
   
   
   
    await page.locator('div.suggestions-dropdown').waitFor({state : 'visible', timeout: 1500});
    const suggestionlink = await page.locator('a.suggestion-link').count();

    
    console.log(suggestionlink);


    await page.locator('a.suggestion-link').filter({hasText : 'Indian National Congress'}).click();


    await expect(page.getByRole('heading',{name : 'Indian National Congress'})).toBeVisible();
    await page.waitForTimeout(2000);


});


