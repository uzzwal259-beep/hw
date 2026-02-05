// Exercise 1: Variables and Data Types

let name = "Ujjawal Yadav";   // string
let age = 20;                 // number
let email = "ujjawal@gmail.com"; // string

console.log("Exercise 1 Output:");
console.log("Name:", name);
console.log("Age:", age);
console.log("Email:", email);


 Exercise 2: Functions and Conditional Statements

function isAdult(age) {
  if (age >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
}

console.log("Exercise 2 Output:");
console.log("Age 20:", isAdult(20));
console.log("Age 15:", isAdult(15));
console.log("Age 18:", isAdult(18));

// Exercise 3: Loops

console.log("Exercise 3 Output:");

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Exercise 4: Arrays and Loops

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

console.log("Exercise 4 Output:");

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// Exercise 5: Conditional Statements and Functions

function isEven(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log("Exercise 5 Output:");
console.log("10:", isEven(10));
console.log("7:", isEven(7));
console.log("25:", isEven(25));
console.log("100:", isEven(100));

// Exercise 6: Conditional Statements and Loops

console.log("Exercise 6 Output:");

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i + " is Even");
  } else {
    console.log(i + " is Odd");
  }
}

// Exercise 7: Functions, Arrays, and Loops

let numbers = [10, 20, 30, 40, 50];

function sumArray(array) {
  let sum = 0;

  for (let i = 0; i < array.length; i++) {
    sum = sum + array[i];
  }

  return sum;
}

console.log("Exercise 7 Output:");
console.log("Array:", numbers);
console.log("Sum:", sumArray(numbers));

// Exercise 8: Nested Loops

console.log("Exercise 8 Output: Multiplication Table (1 to 10)");

for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }
  console.log("--------------"); // separator after each tab//le
}
