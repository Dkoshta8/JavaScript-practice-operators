//JavaScript Arithmetic Operators
//Arithmetic operators perform arithmetic on numbers (literals or variables).

//Operator	Description
//  +	    Addition
//  -	    Subtraction
//  *    	Multiplication
//  **   	Exponentiation (ES2016)
//  /   	Division
//  %	    Modulus (Remainder)
//  ++      Increment
//  --   	Decrement

//---------------------------------------------------------------------------------------------------
//Arithmetic Operations
//A typical arithmetic operation operates on two numbers.

//The two numbers can be literals:

//Example
let x = 100 + 50;

//or variables:
//Example
let x2 = a + b;

//or expressions:
//Example
let x3 = (100 + 50) * a;
//-----------------------------------------------------------------------------------------------------------

//Adding
//The addition operator (+) adds numbers:

//Example
let x4 = 5;
let y4 = 2;
let z = x4 + y4;
//----------------------------------------------------------------------------------------------

//Subtracting
//The subtraction operator (-) subtracts numbers.

//Example
let x5 = 5;
let y5 = 2;
let z5 = x5 - y5;

//-------------------------------------------------------------------------------------------------

//Multiplying
//The multiplication operator (*) multiplies numbers.

//Example
let x6 = 5;
let y6 = 2;
let z6 = x6 * y6;
//-------------------------------------------------------------------------------------------------

//Dividing
//The division operator (/) divides numbers.

//Example
let x8 = 5;
let y8 = 2;
let z8 = x8/ y8;

//-------------------------------------------------------------------------------------------
//Remainder
//The modulus operator (%) returns the division remainder.

//Example
let x7 = 5;
let y7 = 2;
let z7 = x7 % y7;



let num=62;

num=64;//we can reassign value of let variable
console.log(num+10); console.log(num+10)
 let num1=78;
 //------------------------------------------------------------------------------
//Incrementing
//The increment operator (++) increments numbers.

//Example
let x9 = 5;
x9++;
let z9 = x9;
//----------------------------------------------------------------------------------
//Decrementing
//The decrement operator (--) decrements numbers.

//Example
let k = 5;
k--;
let h = k;

//--------------------------------------------------------------------------------------------
console.log(num1++);
console.log(num1);
// post increment operator=variable ki value ko pahle print karega that increment karega
let num2=78;
++num2;
console.log(num2);
console.log(num2++);
console.log(num2);
//pre increment operator=variable ki value ko pahle increment karega that print karega
let num3=78;
console.log(++num3);
console.log(num3);
console.log(num3--);
console.log(num3);
console.log(--num3);
//--------------------------------------------------------------------------------------------------
//Exponentiation
//The exponentiation operator (**) raises the first operand to the power of the second operand.

//Example
let a = 5;
let b = a ** 2;
//x ** y produces the same result as Math.pow(x,y):

let a1 = 5;
let b1= Math.pow(a1,2);