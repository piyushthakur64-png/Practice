/*
Array is collection of values stored in single varaible.
Data stored in an array is of same data type.
*/

var name = ['Akola','Pune','Punjab','Haryana','Maharashtra','Rajasthan'];

var name = ['Akola','Pune','Punjab','Haryana','Maharashtra','Rajasthan','Japan'];


//it will print second because we use var and var can be redeclare
console.log(name);

//1) how to acces value in and array

console.log(name[4]);

//2) How to update the value on array with index value

name [5] = 'Economy';
console.log(name);

//3) How to get length of array
//it will give the lenght of an element

console.log(name.length);


//4) How to get index of array from data

console.log(name.indexOf('Japan'));


//5) How to get subarray
var subarray = name.slice(2,6);
console.log(subarray);

//get value form different index

var subarray = [name[4], name[5]];
console.log(subarray);

//6) How to add element at the end
console.log(name);


name.push('UK');
console.log(name);

//7) How to add value at first place
name.unshift('Russia');
console.log(name);

//8) How to remove data form last

name.pop();
console.log(name);

//9) how to remove data form first
name.shift();
console.log(name);

//Java Script array is varaible in size even if we assign size of arayy still we can add

//value in tha array more than its assigned value
//if we are not assigning value to any index then that index will be empty
//here we assign size of array till 6 element but we are adding 7 element from index 0 to 6
var student = new Array(6)
student[0] = 40
student[1] = 50
student[2] = 60
student[3] = 70
student[4] = 80
student[5] = 90
student[6] = 105

console.log(student);

//now we will add only 4 elemnt at different index other will be empty
var company = new Array (8)
company[0] = 'Cognizant'
company[1] = 'TCS'
company[4] = 'Infosys'
company[5] = 'Accenture'

console.log(company);

//Reduce is used to reduce the element or value of an array in to single value

var digit = [40,50,60,70,80,90]

var Newdigit = digit.reduce((sum,digit) => sum+digit, 0)
console.log(Newdigit);

//filter is used to filter the element from array

var kite = [50,60,70,80,90,45,700]

var Newkite = kite.filter(kite => kite % 2 === 0)

console.log(Newkite);


var gst = [9000,6000,7000,8000]
var Newgst = gst.map(gst => gst*18);
console.log(Newgst);

