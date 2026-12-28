import{Page,Locator,expect} from '@playwright/test'


export class LoginPage{
    readonly page:Page;

    constructor(page:Page){

        this.page=page;
    }
    

    get UserName(){
        return this.page.getByPlaceholder('Username');
    }

    
    get Password(){
        return this.page.getByPlaceholder('Password');
    }

    get Logo(){
        return this.page.getByAltText('orangehrm-logo');
    }

    get Button(){
        return this.page.getByRole('button', {name : 'Login'});
    }

    get Dashboard(){
        return this.page.getByRole('heading', {name : 'Dashboard'});
    }

    get Invalid(){
        return this.page.getByText('Invalid credentials');
    }

    get requiredusername (){
       return this.page.locator('.oxd-input-group')
.filter({has:this.page.locator('label', {hasText :'Username'})})
.locator('.oxd-input-field-error-message');
    }

    get requiredpassword(){
        return this.page.locator('.oxd-input-group')
.filter({has:this.page.locator('label', {hasText :'Password'})})
.locator('.oxd-input-field-error-message');

    }
    

    async Login(username:string,password:string){
        await this.UserName.fill(username);
        await this.Password.fill(password);
        await expect(this.Logo.nth(1)).toBeVisible({timeout:15000});
        await this.Logo.nth(1).screenshot({path:'screenshots/LogoImg.png'});
        await this.Button.click();
        await this.page.waitForLoadState('load')
        await expect(this.Dashboard).toBeVisible();
    }

    async InvalidLogin (username:string,password:string){
        await this.page.waitForLoadState('networkidle')
        await this.UserName.fill(username);
        await this.Password.fill(password);
        await expect(this.Logo.nth(1)).toBeVisible();
        await this.Button.click();
        await expect(this.Invalid).toBeVisible({timeout:15000});
    }

    async required(){
        await this.Button.click();
        await expect(this.requiredusername).toBeVisible();
        await expect(this.requiredpassword).toBeVisible();
    }



}