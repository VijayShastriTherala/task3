//Looping Statements
//Print numbers from 1 to 20 using a for loop.

for (let i = 1; i <= 20; i++) {
    console.log(i);
}   


//Print all odd numbers from 1 to 50.
for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}


//Print the multiplication table of 7.
for (let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}  


//Using while loop, print numbers from 20 to 1.
let i = 20;
while (i >= 1) {
    console.log(i);
    i--;
}


//Find the total sum of numbers from 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}
console.log(sum);

//output: 5050


//Loop through this array and print all values.

let fruits = ["apple", "banana", "orange", "grape"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


//Count how many even numbers are present between 1 to 50.
let count = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        count++;
    }
}
console.log(count);

//output: 25


/* Print this pattern using loops:
*
**
***
****
*****  
*/

for (let i = 1; i <= 5; i++) {
    let row = ''; 
    for (let j = 1; j <= i; j++) {
        row = row + "*"; 
    }
    console.log(row);   
}


//Functions
//Create a function named welcome() that prints: Welcome to JavaScript

function welcome() {
    console.log("Welcome to JavaScript");
} 
welcome();



//Create a function that accepts a name and prints: Hello Sandeep
function greet(name) {
    console.log("Hello " + name);
}
greet("Sandeep");


//Create a function that takes 2 numbers and returns the addition.
function add(a, b) {
    return a + b;
}   
console.log(add(10 , 20)); 

//output: 30

//Create a function that adds bonus to employee salary.
function calculateSalary(salary, bonus) {
    return salary + bonus;
}   
console.log(calculateSalary(50000, 5000));

//output: 55000


//Print all keys and values using for in.
let student = {
    name: "Sandeep",
    course: "JavaScript",
    marks: "95"
};
for (let key in student) {
    console.log(key + ": " + student[key]);
}   


//Create a function to find the largest number between two values.
function findLargest(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
console.log(findLargest(10, 50)); 

//output: 50


//15. Mini Employee Task
//Create an employee object and print:

let employee = {
    name: "Sandeep",       
    department: "frontend",
    salary: 50000
};
function bonussalary(salary)    {
    return salary + 5000;
}   
console.log("Employee Name: " + employee.name);
console.log("Department: " + employee.department);
console.log("Salary: " + employee.salary);
console.log("Salary after Bonus: " + bonussalary(employee.salary));  
     
