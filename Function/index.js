// //Without Function
// console.log("Hello");
// console.log("Hello");
// console.log("Hello");

// // With Function
// function greet(name){
//   console.log("Hello, " + name)
// }

// greet("Rahul");
// greet("Mohan");
// greet("Zishan");



// //Function syntax example
// function sayHello(){
//   console.log("Hello JS");
// }
// sayHello();


// //Function with Parameters
// function add(a, b){
//   console.log(a + b);
// }
// add(10, 30);


// //Function calling

// function hello() {
//   console.log("Hii!");
// }
// hello(); //Function call



// //Function with Return statement
// function multiply(a, b) {
//   return a * b;
// }
// let result = multiply(4, 5);
// console.log(result);


// //Function Expression
// let sum = function(a, b) {
//   return a + b;
// };

// console.log(sum(10,20));



//Anonymous Function
// let greet = function sayHello() {
//   console.log("Hello");
// };



//Arrow fumction
//-------Normal function--------->
function greet() {
  console.log("Hello");
}
greet();

// rule-1 ---------Arrow function----->
// const greet = () => {
//   console.log("Hello");
// }
// greet();

// rule - 2 ----(One Parameter)
const square = num => {
  return num * num;
};

console.log(square(5));

// rule-4 -----(Multiple Parameter)
const add = (a, b) => {
  return a + b;
};
console.log(add(5,6));



//Callback Function - Important for Interview
// function greet(name, Callback) {
//   console.log("Hello "+name);

//   Callback();

// }
// function bye() {
//   console.log("bye");
// }

// greet("Rahul", bye);


//Example - 1

let arr = [10,20,30];
arr.forEach(function(item){
  console.log(item);
});


//Example - 2

let cnt = [10,20,30,];
arr.forEach(function(num){
  console.log(num*2);
});






// //sum Function

// function sum(a,b) {
//   return 1 + 4;
// }


// //Practice - 2  Print the numbers of vowels in the string usin Function keyword

// function countVowels(str) {
//   let count = 0;
//   for(const char of str) {
//     if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//       count++;
//     }
//   }
//   console.log(count);
// }

// // Practice - 3
// let n = prompt("Enter your number: ");

// let arr = [];
// for(let i = 1; i <= n; i++){
//   arr[i-1] = i;
// }

// console.log(arr);

// let sum = arr.reduce((res, curr) => {
//   return res + curr;
// });

// console.log(sum);




