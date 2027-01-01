import{Page,Locator} from '@playwright/test';


export class PIM {
readonly page:Page
    constructor(page:Page){
        this.page=page
    }

    get ClickPIM(){
     return this.page.getByRole('link', {name : 'PIM'})
    }

    get Add(){
        return this.page.getByRole('button', {name : 'Add'})
    }

    get ValidateFullName(){
       return this.page.getByText('Employee Full Name')
    }

    get fname(){
       return this.page.getByRole('textbox', {name : 'First Name'})
  
    }
    get lname(){
        return this.page.getByRole('textbox', {name : 'Last Name'})

    }

    get emp(){
        return this.page.locator('div.oxd-grid-2').locator('input')
    }

    get storeempid(){
        return this.emp.inputValue();
    
    }
    get save(){
        return this.page.getByRole('button',{name: 'Save'});
    }

    async PIMFlow(firstName:string,LastName:string){
        this.page.setDefaultTimeout(60_000);
        await this.ClickPIM.click();
        await this.Add.click();
        await this.fname.waitFor({state: 'visible',timeout: 60_000});
        await this.fname.fill(firstName);
        await this.lname.fill(LastName);
        const employeeid = await this.storeempid
        console.log('EMPID is = ' +employeeid);
        await this.save.click();
        return this.storeempid;
    }

}

