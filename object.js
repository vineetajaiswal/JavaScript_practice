// const student = {
//     fullName : "vinii",
//     marks : 88.8,
//     printMarks : function (){
//         console.log("marks =",marks);


//     },
// };
// 

// // asynchronus
// console.log("1");

// setTimeout(() => {
//     console.log("2");
// },  3000);

// console.log("3");

// promise -- future result

// let promise = new promise((resolve) => {

//     setTimeout(() => {
//         resolve("food delivered");
//     }, 3000);

// });

function hello() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Hello Vinii");
        }, 2000);

    });

}

async function test() {

    console.log("Start");

    let data = await hello();

    console.log(data);

    console.log("End");

}

test();
