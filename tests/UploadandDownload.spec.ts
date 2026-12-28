import {test, expect} from '@playwright/test';


test('upload with set input file', async({page}) =>{

    await page.goto('https://letcode.in/file');
    await page.setInputFiles("input[type ='file']", "D:/Piyush Personal/Piyush-4.docx");
    await expect(page.getByText('Selected File: Piyush-4.docx')).toBeVisible();
});

test.only('Upload with listener method', async({page,context}) =>{

    await page.goto('http://trace.playwright.dev/');
    const [file] = await Promise.all([

            page.waitForEvent('filechooser'),
            await page.getByRole('button', {name:'Select file'}).click()

    ]);

    await file.setFiles("C:/Users/piyus/Downloads/trace.zip");
    });

    test('Upload Multiple File', async ({page}) => {

         await page.goto('https://letcode.in/file');
    await page.setInputFiles("input[type ='file']", ["D:/Piyush Personal/Piyush-4.docx",
        "C:/Users/piyus/Downloads/Piyush-7.pdf"]);


    })
