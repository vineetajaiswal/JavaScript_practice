// operators-- arithmetic , comparison,logical,assignment,unary,ternary

//arithmetic
// let a = 10, b = 3;

// // a + b  // 13
// console.log(a+b);
// a - b  // 7
// console.log(a-b);
// a * b  // 30
// console.log(a*b);
// a / b  // 3.33
// console.log(a/b);
// a % b  // 1 (remainder)
// console.log(a%b);
// a ** b // 1000 (power)
// console.log(a**b);

//Increment / Decrement
// let x = 5;

//x++ // post → use then increase
//++x // pre → increase then use
//x-- // decrease

// let x = 5;
// console.log(x++); // 5
// console.log(++x); // 7

// //comparison
// 5 == "5"   // true ❌
// 5 === "5"  // false ✅
// 5 != 3     // true
// 5 !== "5"  // true
// 5 > 3      // true
// 5 < 3      // false
// 5 >= 5     // true

// assignment


// let x = 10;

// x += 5; // 15
// console.log(x);
// x -= 3; // 12
// console.log(x);
// x *= 2; // 24
// console.log(x);
// x /= 4; //6
// console.log(x);

// logical
// true && false // false (AND)
// true || false // true  (OR)
// !true         // false (NOT)

//unary  + - ! typeof ++ --
// +"5" convert string into num
// typeof will give type og that value

// ternary Operator
// Short form of if...else.
// condition ? trueValue : falseValue

let age = 20;

let result = age >= 18 ? "adult" : "minor" ;
console.log(result);
