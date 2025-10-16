
// Q1: What is an array in JavaScript? 
// An array is a data structure that can store more then one values of any data type in a single variable.
// Real-life examples: 
// 1. A list of groceries: ['milk', 'eggs', 'bread']
// 2. A list of temperatures for the week: [25, 27, 23, 28, 30]
// 3. A list of student scores: [90, 85, 95, 88]

console.log("Q1: Arrays are collections of values");

// Q2: How do you create an array? 
// Method 1: Using array literal
let fruits = ['apple', 'banana', 'orange'];
console.log("Method 1:", fruits[0]);

// Method 2: Using Array constructor
let numbers = new Array(1, 2, 3, 4, 5);
console.log("Method 2:", numbers);

// Method 3: Using Array.of()
let colors = Array.of('red', 'green', 'blue');
console.log("Method 3:", colors);

// Q3: What data types can you store inside an array? 
let mixedArray = [1, 'hello', true, 3.14, null];
console.log("Q3: Mixed array:", mixedArray);

// Q4: What is the difference between an array and a single variable? 
// An array can store multiple values, while a single variable can store only one value.
let singleVariable = 10;
let array = [1, 2, 3, 4, 5];
console.log("Q4: Single variable:", singleVariable);
console.log("Q4: Array:", array);

// Q5: How do you access specific items from an array? 
let myArray = ['apple', 'banana', 'orange'];
console.log("Q5: First element:", myArray[0]);
console.log("Q5: Last element:", myArray[myArray.length - 1]);

// Q6: How do you change a value in an array? 
myArray[1] = 'mango';
console.log("Q6: Updated array:", myArray);

// Q7: What does .length do? 
console.log("Q7: Array length:", myArray.length);

// Q8: How can you add a new element to the end of an array without using .push()? 
myArray[myArray.length] = 'grape';
console.log("Q8: Updated array:", myArray);

// Q9: Using loops with arrays
// For loop
for (let i = 0; i < myArray.length; i++) {
    console.log("Q9: For loop:", myArray[i]);
}

// While loop
let i = 0;
while (i < myArray.length) {
    console.log("Q9: While loop:", myArray[i]);
    i++;
}

// For...of loop
for (let fruit of myArray) {
    console.log("Q9: For...of loop:", fruit);
}

// Q10: Write a program that prints all numbers in an array multiplied by 2 using a loop.
let numbersArray = [1, 2, 3, 4, 5];
for (let number of numbersArray) {
    console.log("Q10: Number multiplied by 2:", number * 2);
}

// Q11: Create an array of names and print each name in uppercase using a loop.
let names = ['john', 'jane', 'bob'];
for (let name of names) {
    console.log("Q11: Uppercase name:", name.toUpperCase());
}

// Q12: Write a program that counts how many items are in an array without using .length.
let c= 0;
for (let _ of myArray) {
    c++;
}
console.log("Q12: Array length without .length:", c);

// Q13: Create an array of numbers and use a loop to find the largest and smallest number.
let numbersArray2 = [34, 45, 7, 23, 56, 89, 12];
let largest = numbersArray2[0];
let smallest = numbersArray2[0];
for (let number of numbersArray2) {
    if (number > largest) {
        largest = number;
    }
    if (number < smallest) {
        smallest = number;
    }
}
console.log("Q13: Largest number:", largest);
console.log("Q13: Smallest number:", smallest);