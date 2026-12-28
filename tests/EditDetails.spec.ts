import{test} from '@playwright/test'
import { LoginPage } from '../page/LoginPage';
import { editemployee } from '../page/EditEmployeeDetails';
import { PIM } from '../page/PIMPage';
import { employeedetails } from '../Utils/Helper';


test('Edit' , async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const Frame = new LoginPage(page)
    const pim = new PIM(page)
    const edit = new editemployee(page)
    const details = employeedetails.getDetails();
    await Frame.Login('Admin','admin123');
    //await pim.PIMFlow('Framework','Excel');
    const employeeId = await pim.PIMFlow(details.firstName,details.lastName);
    
    await edit.Editdetails(employeeId);
});