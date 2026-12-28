# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: FrameworkLogin.spec.ts >> Framework Login
- Location: tests\FrameworkLogin.spec.ts:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import{LoginPage} from '../page/LoginPage'
  3  | import testdata from '../testdata/testdata.json'  with { type: 'json' };
  4  | import { exceldata } from '../Utils/Excel';
  5  | test('Framework Login', async({page}) => {
  6  | 
> 7  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  8  | 
  9  | const Frame = new LoginPage(page)
  10 | 
  11 | await Frame.Login(testdata.validuser.username,testdata.validuser.password);
  12 | 
  13 | });
  14 | 
  15 | test('Invalid', async({page})=>{
  16 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  17 |     const invalid = new LoginPage(page)
  18 |     const data = exceldata.getData('./testdata/ExcelData.xlsx','InvalidCredential',0);
  19 |     await invalid.InvalidLogin(data.InvalidUsername,data.InvalidPassword);
  20 |     console.log('invalid data=' +data.InvalidUsername);
  21 | });
  22 | 
  23 | 
  24 | test('Required', async({page}) => {
  25 | 
  26 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  27 |     const RequireFields = new LoginPage(page)
  28 |     await RequireFields.required();
  29 | });
```