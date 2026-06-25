// DSA > Data Structure & Algorithm 

// Basic logics on JS > VAR, OPERATOR, OPERATION ON OPERATOR 

// 1. Sum of two integers. relation b/w integers and string. 

// let a = 11;
// let b = 13;

// console.log(a+b);

// number ko double qoutes me likhoge string ban jaega 

// 2. Sum and message. type coerision.

// let aa = 12;
// let bb = 16;

// console.log("Sum of aa and bb is: " + (aa+ bb)); // output 1216
// console.log("Sum of aa and bb is: " + (aa+ bb)); // output 26
// console.log(aa+ bb + "Sum of aa and bb is: "); // output 26

// type coerision > me apke operator ke hisaab se calculation krunga
// jese apne + kia string k sth to string ban jaega 

console.log("1"+1); // output: 11
console.log("1"-1); // output: 0
console.log("1"*1); // output: 1
console.log("1"/1); // output: 1


// 3. Accept and print the answer. 

// let c = parseInt(prompt("enter the number1"));
// let d = parseInt(prompt("enter the number2"));

// console.log(c + d);

// type casting > kisi data types ko dosre data type me change krne ko kehty hai. 

// 4. Swap two variables via 3 methods. 

// 1st method 

// let swapA = 12;
// let swapB = 14;

// let swapC = swapB;  // c= 14; b = 14;
// swapB = swapA;  // b = 12;
// swapA = swapC;  // a = 14;

// console.log(swapA,swapB);

// 2nd method 

// let a = 12;
// let b = 14;

// a = a + b; // a = 26
// b = a - b; // b = 12
// a = a - b; // a = 14

// 3rd method

// destructring 

// let a = 20;
// let b = 30;

// [a,b] = [b,a];

// console.log(a,b);


// Operators and their question. 

// Arthimetic operators 
// + - / * % 


// Relational Operator 
//  > < <= >= != !== = == ===

// Logical operator 
// &&, || 

// Unary operator 
// ++, -- 

// let a = 12;

// // ++ > increament 

// // post increament 

// a++;
// // ++ bad me laga hai pehla same value print hugi bad me change hugi 

// // pre increament 

// ++a;
// // ++ pehla laga hai pehla increamenet huga bad me value use hugi 

// // same for decreament 
// // -- decreament 

// // post decreament 

// a--;

// // pre decreament 

// --a;

// Q1:

let i = 11;

i = i++ + ++i;

console.log(i);

// Q2: 

// let a = 11;
// let b = 12;
// let c = a + b + a++ + b++ + ++a + ++b;

// console.log("a-" + a); // 13
// console.log("b-" + b); // 14
// console.log("c-" + c); // 73

// Q3: 

// true = 1; false = 0;

let d = true;
d++;
console.log(d);

// let num = 4563;

// console.log(num + 10);
// console.log(num -10);
// console.log(num / 10);
// console.log(num * 10);
// console.log(num % 10);

// // agar last wala digit remove krna ho 

// console.log(Math.floor(num/10)); // 456

// // agar 2 digit hatane ho last se 

// console.log(Math.floor(num/100)); // 45

// // aur agar last wala digit chaiye ho sirf 

// console.log(num%10); // 3

// // Math function 

// math.floor(); // decimal hatane ke liye 
// Math.round();  // round figure kr deta hai decimal ko
// Math.random();  // random number generate karega 0 se 1 ke darmiyan
// toFixed(2):;    // point k bd 2 digit dega, or wo usko string bana deta hai
// Math.ceil(10.1);   // kahi par b point ajaye ek number brh jaega 
// Math.trunc(10.98);  // remove the decimal point 
// Math.pow(2,5);  // 2 ki power 5 
// Math.sqrt(100);  // kisi bhi number ka square root maloom karna
// Math.cbrt(9); // cube root maloom karna 
// Math.abs(-13);  // negative values ko positive bana deta hai
// Math.max(10,20,30);  // ye bada number dega
// Math.min(10,20,30); // ye chota number dega


// Math problems 

// 5. Calculate area and perimeter of rectangle. 

let length = 13;
let width = 16;

let area = length * width;
let perimeter = 2 * (length + width);

console.log(area);
console.log(perimeter);


// 6. Area of triangle by Heron's formula. 

let a = 12;
let b = 10;
let c = 8;

let s = (a + b + c)/2.

let areaOfTriangle = Math.floor(Math.sqrt(s*(s-a)*(s-b)*(s-c)));

console.log(areaOfTriangle);

// 7. Circumference of circle.

let radius = 17;

let circumference = 2 * Math.PI * radius;

console.log(Math.floor(circumference));

// Generate OTP Number upto 4 digit 

let randomOtpNum = Math.floor(Math.random() * 10000);

console.log(randomOtpNum);

// Conditional Statement 

// 8. Valid user. 

let age = parseInt(prompt("enter your age"));

if(age > 18){
    console.log("valid user");
} else {
    console.log("not valid user");
}

// 9. Shop discount.

let amount = parseInt(prompt("enter amount"));

if (amount <= 5000) {
    let discount = (amount * 0) / 100;
    console.log(`discount applied: ${discount}`);
} else if(amount > 5001 || amount <= 7000){
         discount = (amount * 5) / 100;
    console.log(`discount applied: ${discount}`);
} else if(amount > 7001 || amount <= 9000){
     discount = (amount * 10) / 100;
    console.log(`discount applied: ${discount}`);
} else if(amount > 9000){
     discount = (amount * 20) / 100;
    console.log(`discount applied: ${discount}`);
} else {
    console.log("invalid input");
}

// 10. Bijli bill.

// 11. INR denomination.

// Ternary operator, switch and One case handling multiple values. 

// loop

// for loop 

// 12. print n hello worlds. 

// 13. One to n number and vice versa.

// 14. Sum of n natural numbers and factorial of numbers.

// 15. Factors of number. 

// 16. Prime number. 

// While loop 

// 17. Sum of digits. 

// 18. Reverse of number. 

// 19. strong numbers.

// Do while

// 20. Repeat hello

// 21. Calculator.

// 22. Guess the number.


// Pattern Programming. 

// Nested loops 

// Pattern Questions. 

// Arrays

// Introduction 
// Fixed and dynamic size of array. 
// accepet value from user and assign in the array. 


// 23. Sum of array elements.

// 24. max element from array.

// 35. second max element from array.

// 36. reverse the array. 

// 37. all zeros to the left and all ones to the right.


// String 

// Inroduction of strings 
// methods of string 

// 38. Print each character in new line. 

// 39. print in reverse order.

// 40. check if string is pallindrome or not.

// 41. Toggle each character.

// 42. frequency of each character.

// class and object
// constructor 
// prototype object 
// this keywords 
// design problems 


// Advanced Array Problems 

// 43. Left and right rotation by k element.

// 44. Remove duplicates from the sorted array.

// 45. Merge sorted array.

// 46. Best time to buy and sell stocks.

// 47. Maximum subarray/kadnae's algorithm.

// 48. Majority element/ more's voting algo.

// 49. Trapping rain water.

