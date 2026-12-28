import {faker} from '@faker-js/faker'


export class employeedetails {

    static getDetails(){

    
    const firstNames = faker.person.firstName();
    const lastNames = faker.person.lastName();
    const emploids = faker.number.int({min:1000, max: 9999});

    return{

        firstName:firstNames,
        lastName:lastNames,
        emploid:emploids

    }
    }
}