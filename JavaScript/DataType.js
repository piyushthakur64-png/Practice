/* Data Type

The kind or type of value varaible store is called as data type.

There are two types of data type

1) Premitive Data Type 

This is Immutable and fixed in size

ex

let name = 'john' memory allocation is 1004
name = 'playwright' memory alloccation is 1007

in above example it allocating new memory to name isntead of updating the existing.

2) Non-Premitive Data Type

This is Non-Immutable and vary in size



Types of Premitive data type.

1) String - Represent the textual data in single or double quote

let name = 'Playwright';

2) Number - Represent the numeric value it can be Int or Boolean

let Number = 99;
let digit = 99.99;

3) Boolean - Represent logical value it can be true or false

let isStudent = true;
let isClass = false;

4) null - When we intentionally assign null to any variable then that is null data type.

let class = null;

5) undefined - When we will declare the varibale and we will not assign any value to that varaible then it is undefined.

if need then we will assign value to that variable.

let name;

6) BigInt - Represnet larger number.

7) Symbol - Represnt unique and immutable value oftern used as object and property keys.

let uniqueId = Symbol('id');

*/

//To check the type pf data type

let name = 'Playwright';
console.log(typeof name);



let age = 6;
console.log(typeof age);

let student = true;
console.log(typeof student);

let value = null;
console.log(typeof value);

/* Non-Primitive Data Type

This Data Type are non-immutable and vay in size

ex

let name = 'Playwright' -- memory allocation is 1004
let name = 'Automation' -- mempry allocation is 1004 because it will update the memory allocation


Type of non-premitive data type

1) Object - It is use to store data with multiple data type.
in form of key and value pair

let employee ={


name : 'John'
age : 25
empid : 779800
Department : 'IT'
};

2) Array - It is used to store data with same data type

let fruits = ['Apple','Mango','Grapes','Pineapple','Papaya'];

console.log(fruits[4]);

3) Function - It is block of code that can be called with argument and print value.

function greet (name) {
      return 'Hello, ${name}';
}



console.log(greet('Playwright'));

*/

