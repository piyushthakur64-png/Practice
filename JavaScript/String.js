/* Sting is premitive data type and it represnt the textual content in single or double quote*/


//1) sting to upper case
let $upper = 'Japan'
console.log($upper.toUpperCase());

//2) string to lower
let $lower = 'LONDON'

console.log($lower.toLowerCase());

//3) string lenght
let $length = "India"
console.log($length.length);

//4) slice the string
let $slice = "Bangalore"

console.log($slice.slice(0,5));

// //5) split will get the result in array and we have provide from where we have to split it
let city = "Chennai"
let newcity = city.split('e');
console.log(newcity);

//6) leght of the index
console.log(newcity[0].length);

//7) trim will trim the space form first and last

let firstname = '    Tamilnadu    '; //17
console.log(firstname.trim());
console.log(firstname.trimStart());
console.log(firstname.trimEnd());

//8) convert string to number

let number = '80';
let digit = parseInt(number);
console.log(number);
console.log(typeof digit);

let add = '20';
let addition = '60';
let result = add + addition;

console.log(result);

let resultadd = parseInt(add) + parseInt(addition);
console.log(resultadd);
console.log(typeof resultadd);

//9) convert number to string

let value = 80;
console.log(typeof value);
let $value = value.toString();
console.log(typeof $value);

//10) Get the count of each element in array
var arrayelement = ['Japan','Bangalore','Chennai','England']
console.log(arrayelement.length);

var arrayjoin = arrayelement.join();
console.log(arrayjoin);
console.log(arrayjoin.length);




