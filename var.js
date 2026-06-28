// var let const
var a = 12;
var username = "vini";
var a;
let a = 23;
const a = 24;
// declarations and initialization

var a; // declare
var a = 23; //declare and initialization
let a;
let a = 24;
const Pi = 3.41;

//scope (global,block,functional)
var a = 444; //global scope

{
    let a = 33; //blocked scope
} 

function abcd(){
    if (true) {
        var c = 22;  // var functional scope
    
    }
}

//reassignment, redeclaration
let a = 33;
a = 22;

let b = 22;
b = 24;

//temporal dead zone tdz

console.log(a);
 let a = 22;

 //hoisting impact per type 
//  var -> hoist -> undefined
//  let -> hoist -> X
//  const -> hoist -> X refrence error

