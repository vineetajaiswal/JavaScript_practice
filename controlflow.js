// Control flow means the order in which code executes.
// Normally JavaScript runs code top to bottom, but control flow statements let us change that order based on conditions or loops.
// console.log("Start");
// console.log("Middle");
// console.log("End");

// if else else if
//switch case
//early return pattern

//if statements code runs only if condition is true
// let age = 22;
// if (age >= 18) {
//     console.log("you can vote");
// }

//if-else if condition is true first block runs otherwise elsse block runs
// let age = 16;
// if (age >= 18) {
//     console.log("adult");

// } else {
//     console.log("minor");
// }

//else if (multiple conditions)
// let marks = 75;
// if (marks >= 90) {
//     console.log("A");

// } else if (marks >= 60) {
//     console.log("B");
// } else {
//     console.log("c");
// }

// Nested if

// if inside another if.

// let age = 30;
// let hasID = true;

// if(age >= 18){

//     if(hasID){
//         console.log("entry allowed")
//     }
// }

// switch
// let day = 2;
// switch(day){
//     case 1:
//         console.log("monday");
//         break;

//     case 2:
//         console.log("tuesday");
//         break;
        
//     case 3:
//         console.log("wednesday");
//         break;

//     default:
//         console.log("Invalid");        
// }



// loops ----- loops repeat code
// for(initializaton ; condition ; update);
// for (let a = 5 ; a <= 10 ; a++){
// console.log(a);
// }

// while loop ------ Runs while condition is true

// let i = 1;
// while( i <= 5 ){
//    console.log(i);
//    i++;
// }


// do...while Loop -- run at least once if condition is false

// let i = 1;
// do{
//     console.log(i);
//     i++;
// }
// while(i <= 5);

// for of loop --- used for arrays and strings
// let fruits = ["apple","banana", "mango"]
// for(let fruit of fruits){
//     console.log(fruit)
// }

//  for in loop  --- used for objects
// let student = {
//     name : "vini",
//     age : 22
// };
// for(let key in student){
//     console.log(key);
// }

// Jump Statements

// Used to control loop execution.
// break

// Stops loop completely.
// for(let i = 1; i <= 5; i++){

//    if(i === 3){
//       break;
//    }

//    console.log(i);
// }


// continue

// Skips current iteration.
// for(let i = 1; i <= 5; i++){

//    if(i === 3){
//       continue;
//    }

//    console.log(i);
// }

// return

// Stops function execution and returns value.
// function add(a, b){
//    return a + b;
// }

// console.log(add(2, 3));