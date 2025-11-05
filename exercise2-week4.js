function sum(n) {

  if (typeof n !== "number" || n % 1 !== 0) {
    return "This is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}
console.log("Sum of numbers:", sum(5));
console.log("Sum of numbers:",sum("5"));
console.log("Sum of numbers:",sum(6.8));
console.log("Sum of numbers:",sum("hello"));
console.log("_______________________________________________________________")

function factorial(num) {
  if (typeof num !== "number" || num < 0 || num % 1 !== 0) {
    return "Please enter a real positive integer";
  }

  let result = 1;
  for (let i = num; i >= 1; i--) {
    result *= i;
  }
  return result;
}

console.log("Factorial :", factorial("6")); 
console.log("Factorial :", factorial(4));
console.log("Factorial :", factorial(8.9));
console.log("Factorial :", factorial("rat"));
console.log("_______________________________________________________________")

function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a;
  }
  if (arguments.length === 3) {
    return a + b + c;
  }
  if (arguments.length === 4) {
    return (a + b) / (c + d);
  }
  return "Invalid arguments";
}

console.log("funkyMath(8,2,3,5)",funkyMath(8,2,3,5));
console.log("funkyMath(2,30):", funkyMath(2, 30));
console.log("funkyMath(5,20,16):", funkyMath(5, 20, 16));
console.log("funkyMath(69,23,33,67):", funkyMath(69,23,33,67)); 
console.log("funkyMath(1):", funkyMath(1)); 
console.log("_______________________________________________________________")

let numbers = [1, 2 , 33, 45, 6,44];
let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}
numbers.sort((a, b) => a - b);
oddNumbers.sort((a, b) => a - b);

console.log("Odd numbers (sorted):", oddNumbers);
console.log("_______________________________________________________________")

let me = {
  firstName: "Taaraa",
  lastName: "Haron",
  age: 18,
  favouriteColour: "Pink",
  dreamCar: "porshe 911"
};
me.favouriteFood = "Pizza";
delete me.age;

console.log("about me", me);
console.log("_______________________________________________________________")



