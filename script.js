 // const num1 = +prompt("enter the values of L or die ");
// // const num2 = +prompt("enter the values of l or die ");
// // const area = num1 * num2 

// // console.log("the area of the rectangle is " +area )
// // const num = +prompt("enter the number  or die ");
// // if (num %2===0)
// //     console.log("the number u chose is even " )

// //  if (num %2===1)
// //     console.log("the number u chose is odd " )
//  const starting = +prompt("enter the starting num or die");
//  const ending = +prompt("enter the ending num or die");
//  for (var i = starting; i<= ending; i++) {if (i %2 !==0)}
//     {console.log("i");}

// const number = +prompt("enter a number m8")
// for (var i=1; i<=10; i++)
// console.log(number + "*" +i+"="+number*i)
//  Var  number = +prompt("enter a number m8")
//  var sum =0;
// while(number> 0){
//     sum= sum+number; number--;

// } console.log ("sum=" + sum)
// const numbers = [5,10,15,20]
// const sum = numbers.reduce ((total,number) => total*number,1 )
// console.log  (sum)
// const playlist = ["song1","song2","song3","song4"] 
// console.log (playlist);
// for(var index=0; index >)
// const student = {
//   name: "rick astely",
//   level:13,
//   subjects: {
//     math: "75/20 cuz he smart af",
//     science: "20/20",
//     english:"17/20"
//   }
// };
// console.log(student.subjects.math); 
// Reverse string
const str = prompt("Enter the word it shouldn't take this long:");
console.log("Reversed:", str.split("").reverse().join(""));

// Sum of array
const cols = prompt("Enter number of columns so the mashine can calculate it for you dont you have a calculator in your phone?:");
const arr = [];
for (let i = 0; i < cols; i++) arr.push(Number(prompt("Value " + (i+1) + ":")));
console.log("Sum:", arr.reduce((a, b) => a + b, 0));

// Prime check
const num = Number(prompt("Enter a num so iy can see if it's prime or not even tho it's like the esiest thing ever
  :"));
let prime = num > 1;
for (let i = 2; i < num; i++) if (num % i === 0) prime = false;
console.log(num + " is " + (prime ? "prime" : "not prime"));