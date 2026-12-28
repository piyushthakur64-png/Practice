/*
Function

Function is block of code that can be call with help of argument and return value.
Function is independent block of code that can perform any task.
Function does not require any Object.
*/

//Decalre the Function

function addition (a,b){
    return a+b;
}
console.log(addition(200,400));
console.log(addition(600,800));
console.log(addition(2,4));
console.log(addition(6,8));
console.log(addition());

//The funtion which dont have any name is called as anonyms funtion.
//To call anonynyms funtion we need to declare that in to variable and then we can call it.

let multiply = function (c,d){
    return c*d;
}
console.log(multiply(200,6));


//Method

//Method is simple function that is stored inside class or object.



class Loginclass{
validlogin(g,h){
    return g**h;
}
}
const login = new Loginclass();
console.log(login.validlogin(6,5));



