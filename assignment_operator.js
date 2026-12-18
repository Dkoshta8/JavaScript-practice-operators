//Logical Assignment Operators
//Operator	        Example	            Result
//&&=	           x = true; x &&= 10    	x = 10
//||=	           x = false; x ||= 10  	x = 10
//??=	           x = null; x ??= 10	    x = 10

const grrom="vivek";
let bride="manya";
//grrom="aryam";
console.log(grrom==bride);
console.log(grrom!=bride);
console.log(grrom,"weds",bride);
//assignment operator = jab bhi variable ko value assign karte ha to wo assignment operator ka use hota ha
//addition assignment operator
let a=74;
a+=46;//a=a+46
console.log(a);
//substraction assignment operator
a-=46;
console.log(a);
//munltiplicaton assingment operator
a*=3;
console.log(a);
//division assingment peratro
a/=3;
console.log(a);
//reaminder assignment operator
a%=3;
console.log(a);
//exponential assingment operator
a**=3;
console.log(a);

// comparison operator = jab bhi variable ki value ko compare karte ha to wo comparison operator ka use hota ha
// comparison operators = me jab bhi operator ka use hota ha to wo true ya false return karta ha
// logical operator = jab bhi variable ki value ko compare karte ha to wo logical operator ka use hota ha
//-------------------------------------------------------------------------------------------------------

//String Assignment
//Two assignment operators can assign values to strings:

//The Simple Assignment Operator= assigns a simple value to a string.

//The Addition Assignment Operator= adds a value to a string.
//---------------------------------------------------------------------------------------------------
//The = Operator
//The Simple Assignment Operator assigns a value to a variable.
//String Assignment
let text = "Hello";
//-----------------------------------------------------------------------------------------------------
//The += Operator
//The Addition Assignment Operator Can also be used to add strings.

//Addition Assignment Example
let text1 = "Hello"; text1 += " World";
//-----------------------------------------------------------------------------------------------------
//##The &&= Operator
//The Logical AND assignment operator is used between two values.

//If the first value is true, the second value is assigned.

//Logical AND Assignment Examples
let x = true;
let y = x &&= 10;
//-----------------------------------------------------------------------------------------------------------
//The ||= Operator
//The Logical OR assignment operator is used between two values.

//If the first value is false, the second value is assigned.

//Logical OR Assignment Examples
let x1 = false;
let y1 = x1 ||= 10;
//----------------------------------------------------------------------------------------------------
//The ??= Operator
//The Nullish coalescing assignment operator is used between two values.

//If the first value is undefined or null, the second value is assigned.

//Nullish Coalescing Assignment Examples
let x2;
x2 ??= 10;
//---------------------------------------------------------------------------------------
//The Spread (...) Operator
//The ... operator splits iterables into individual elements.

//Example
let text3 = "12345";

let min = Math.min(...text3);
let max = Math.max(...text3);





