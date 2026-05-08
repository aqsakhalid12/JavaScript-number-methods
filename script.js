// JavaScript First 10 Number Methods
// 1. toString()
// Converts number into string/text

let price = 500;
let priceText = price.toString();

console.log(priceText); // "500"
console.log(typeof priceText); // string

// 2. toExponential()
// Converts number into exponential form

let population = 5000000;

console.log(population.toExponential(2)); // 5.00e+6

// 3. toFixed()
// Rounds number and keeps fixed decimals

let bill = 99.4567;

console.log(bill.toFixed(2)); // 99.46

// 4. toPrecision()
// Formats number with total length

let marks = 89.456;

console.log(marks.toPrecision(4)); // 89.46

// 5. valueOf()
// Returns original number value

let salary = 45000;

console.log(salary.valueOf()); // 45000

// 6. Number()
// Converts value into number

let age = "22";

console.log(Number(age)); // 22

// 7. parseInt()
// Converts string into whole number

let productPrice = "450.99";

console.log(parseInt(productPrice)); // 450

// 8. parseFloat()
// Converts string into decimal number

let discount = "25.75";

console.log(parseFloat(discount)); // 25.75

// 9. isNaN()
// Checks if value is NOT a number

let data = "Hello";

console.log(isNaN(data)); // true

// 10. isFinite()
// Checks if number is finite/valid

let amount = 5000;

console.log(isFinite(amount)); // true
