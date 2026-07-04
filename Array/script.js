//Practice -1 

let cities = ["Delhi", "Mumbai", "Pune"];

for(let city of cities) {
  console.log(city)
}


// Practce - 2 (Marks of student)
let marks = [85, 87, 95, 44, 37, 60];
let sum = 0;

for(let value of marks) {
  sum += value;
}

let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`);


//Practice - 3(Price of 5 items and all items have an offer of 10% OFF on item.)

let items = [250, 645, 300, 900, 50];

for(let i = 0; i < items.length; i++) {
  let offer = items[i] /10;
  items[i] -= offer;
}

console.log(items);

//Practice -4 splice method

let arr = [1, 2, 3, 4, 5, 6, 7];

// arr.splice(2, 2, 4, 4,);   // first check

//Add element
arr.splice(2, 0, 101,);  //Second check

//Delete Element
arr.splice(3,1);// third

//Replace element
arr.splice(4, 1, 10);


