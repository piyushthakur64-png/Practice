/*  
If Else - Conditional Statement

If condition is true then execute the block of code
else stop the execution

if
elseif
elseif
else

*/

let x;
let y = 5;

if (x>y)
{
    console.log('x is greater than y');
}

else if(x<y)
{
    console.log('x is less than y');
}
else if (x==y)
{
    console.log('x is equal to y');
}
else{

    console.log('x is undefined');
}

//while loop

let fuel = 5 ;

while (fuel>0)
{
    console.log('Car is running');
    fuel--;
}

//dowhile
console.log('dowhile');
fuel = 6;
do{
    console.log('car is running');
fuel--;
}while(fuel>0);

//For loop


//Additon of 5 number

let sum = 0;

for(let i = 1; i<=5; i++){

    sum = sum + i;
}

console.log('Sum =' +sum);

//Print multiplication of first 6 digit

let Multiply = 1;

for(let i = 1; i<=6; i++)
{

    Multiply = i*Multiply;
}

console.log('Miltiplication is =' +Multiply);

//Program to run the number form 1 to 50 divisible by 2 and 5

let result = 1;


for(let i = 2; i<=50; i++ )
{
    if (i%2 == 0 && i%5 == 0)
    {
        console.log('Number = ' +i);
    }
}

