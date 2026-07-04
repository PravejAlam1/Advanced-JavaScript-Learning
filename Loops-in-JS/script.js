//Practice Q-1(print the number 1 to 100)

for(let num = 0; num <= 100; num++) {
  console.log(num);
}


//Practice Q-2 (print all even numbers from 0 to 100 )

for(let num = 0; num < 100; num++) {
  if(num % 2 ===0) {
    console.log("Even Numbers = ", num);
  }
}


//Practice Q-3 (Print username using prompt)

let fullName = prompt("Enter your fullname without space");

let username = "@" + fullName + fullName.length;
console.log(username);


