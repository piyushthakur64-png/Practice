import {Page,Locator,expect} from '@playwright/test'
import { PIM } from '../page/PIMPage';
import { LoginPage } from './LoginPage';

export class editemployee {
    readonly page:Page
    readonly pim: PIM;
    constructor(page:Page){
        this.page=page
        this.pim = new PIM(page);
    }


    get SearchWithEmpId(){
       return this.page.locator('.oxd-input-group')
.filter({has:this.page.locator('label', {hasText :'Employee Id'})})
.locator('.oxd-input.oxd-input--active');
    }

    
    get search(){
        return this.page.getByRole('button', { name: 'Search' })
    }

    clickonemployee(employeeid: string):Locator{
        return this.page.locator('.oxd-table-card').filter({hasText:employeeid})
    }

    

    row(employeeid: string):Locator{
        return this.page.locator('.oxd-table-card').filter({hasText: employeeid});
    }

    NewRow(employeeid :string):Locator {
        return this.row(employeeid)

        
    }

    async Editdetails(employeeid:string){
        await this.pim.ClickPIM.click();
        //const employeeid1 = await this.pim.storeempid;
        await this.SearchWithEmpId.fill(employeeid);
        await this.search.click();
        await expect(this.row(employeeid)).toBeVisible();
        var n = await this.NewRow(employeeid).allTextContents();
        await this.row(employeeid).click();
        console.log(n);
    }


}