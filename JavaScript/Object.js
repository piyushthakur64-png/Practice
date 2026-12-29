/*
Object is collection of properties

stored as key and value pairs
It contain data with multiple data type
*/
//Object

//Object with only one data

let emp = {
    empid : 1001,
    empname : 'Playwright',
    isGreat : true,
    good : 'yes'


}

//1) Get detail from object

console.log(emp.empid);
//By array index


console.log(emp['empname']);

//2) How to fill data from object to web page
//await page.locator('anylocator').fill(emp.name);






//3) To update value in array
emp.good = 'Perfect';
console.log(emp);

//4) To check property in object
console.log('good' in emp);

//5) To iterate the values in array
 
for (let a in emp){

    console.log(emp[a]);
};
//-------------------------------------------------
//Two object with array details 
let cities = [{

    Name : 'Bangalore',
    Population : 80,
    isCapital : true,
    Metro : 'Yes'
},

{
Name : 'Tamilnadu',

Population : 60,
isCapital : true,
Metro : 'Yes'

}];

console.log('Obect with 2 array');
//1) to get value from object

console.log(cities[0].Population);
console.log(cities);

//2) Update value
cities[0].Population = 90;
console.log(cities[0].Population);
console.log(cities);

//3) To check any property present in array

console.log('isCapital' in cities[0]);

//4) Iterate values in object

// for (let c in cities){

// console.log(cities[c]);
// };

//one more approach

let city = cities.find(cities => cities.Population === 90);
console.log(city);
console.log(city.Name);

