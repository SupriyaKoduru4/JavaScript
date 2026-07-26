// {/* Task 1: Employee Login System
// Concepts
// Variables
// if-else
// Logical Operator
// let username = "admin";
// let password = "12345";

// if (username === "admin" && password === "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Username or Password");
// }
// Challenge
// Ask username using prompt()
// Ask password using prompt() */}


// let username = prompt("Enter Username:");
// let password = prompt("Enter Password:");

// if (username === "admin" && password === "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Username or Password");
// }

// // output --------> Login Successful


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 2: E-Commerce Discount
// Scenario
// If purchase is above ₹5000 give 20% discount.
// let amount = 6500;

// if(amount >= 5000){
//     console.log("20% Discount Applied");
// }else{
//     console.log("No Discount");
// }
// Challenge
// Calculate final amount after discount. */}


// let amount = Number(prompt("Enter Purchase Amount:")); 

// if (amount >= 5000) {
//     let discount = amount * 20 / 100;
//     let finalAmount = amount - discount;

//     console.log("Discount:", discount); 
//     console.log("Final Amount:", finalAmount);
// } else {
//     console.log("No Discount");
//     console.log("Final Amount:", amount);
// } 

// // output ----> Discount: 1300     Final Amount: 5200

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/



// {/* Task 3: ATM Withdrawal
// Concepts
// Comparison
// if else
// let balance = 10000;
// let withdraw = 4000;

// if(withdraw <= balance){
//     balance -= withdraw;
//     console.log("Transaction Success");
//     console.log("Balance:", balance);
// }else{
//     console.log("Insufficient Balance");
// }  */}


// let balance = 10000;
// let withdraw = Number(prompt("Enter Amount:"));

// if (withdraw <= balance) {
//     balance = balance - withdraw;
//     console.log("Transaction Success");
//     console.log("Balance:", balance);
// } else {
//     console.log("Insufficient Balance");
// }


// //output -----> Transaction Success   Balance: 6000


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 4: Student Grade System
// let mark = 87;

// if(mark >= 90){
//     console.log("Grade A");
// }
// else if(mark >=80){
//     console.log("Grade B");
// }
// else if(mark >=70){
//     console.log("Grade C");
// }
// else{
//     console.log("Fail");
// }     */}


// let mark = Number(prompt("Enter Marks:"));

// if (mark >= 90) {
//     console.log("Grade A");
// }
// else if (mark >= 80) {
//     console.log("Grade B");
// }
// else if (mark >= 70) {
//     console.log("Grade C");
// }
// else {
//     console.log("Fail");
// }


// //output ----> Grade B



// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/*  Task 5: Traffic Signal
// Use switch
// let signal="green";

// switch(signal){

// case "red":
// console.log("Stop");
// break;

// case "yellow":
// console.log("Ready");
// break;

// case "green":
// console.log("Go");
// break;

// default:
// console.log("Invalid");
// }  */}


// let signal = prompt("Enter Signal");

// switch(signal){

// case "red":
// console.log("Stop");
// break;

// case "yellow":
// console.log("Ready");
// break;

// case "green":
// console.log("Go");
// break;

// default:
// console.log("Invalid");
// }

// //output -----> Ready

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/

// {/* Task 6: Online Shopping Delivery Charge
// Order >=1000 → Free Delivery

// Otherwise ₹80 Delivery
// Expected Output
// Order Amount : 750

// Delivery : 80
// Total : 830  */}

// let amount = Number(prompt("Enter Order Amount"));
// let delivery;

// if(amount >= 1000){
//     delivery = 0;
// }
// else{
//     delivery = 80;
// }
// let total = amount + delivery;

// console.log("Order Amount:", amount);
// console.log("Delivery:", delivery);
// console.log("Total:", total);

// // output ----> 
// // Order Amount: 750
// //Delivery: 80
// //Total: 830

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/*  Task 7: User Age Verification
// Age <18
// Not Eligible
// Age >=18
// Eligible
// Use prompt.   */}

// let age = Number(prompt("Enter Age"));

// if(age >= 18){
//     console.log("Eligible");
// }
// else{
//     console.log("Not Eligible");
// }

// // output ----> 16 ---> Not Eligible

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 8: Find Largest Number
// let a=10;
// let b=20;

// if(a>b){
// console.log(a);
// }else{
// console.log(b);
// }
// Challenge
// Find largest among 3 numbers. */}

// let a = Number(prompt("Enter First Number"));
// let b = Number(prompt("Enter Second Number"));
// let c = Number(prompt("Enter Third Number"));

// if(a >= b && a >= c){
//     console.log(a);
// }
// else if(b >= a && b >= c){
//     console.log(b);
// }
// else{
//     console.log(c);
// }

// // output ----> 10 20 30 ----> 30

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 9: Mobile Password
// Allow only 4-digit PIN
// 1234
// Login Success
// 12345
// Invalid PIN
// Hint
// Use
// pin.length   */}

// let pin = prompt("Enter PIN");

// if(pin.length === 4){
//     console.log("Login Success");
// }
// else{
//     console.log("Invalid PIN");
// }

// //output ----> 1234 ---> Login Success

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 10: Product Stock
// Stock =0
// Out of Stock
// Otherwise
// Available */}

// let stock = Number(prompt("Enter Stock"));

// if(stock === 0){
//     console.log("Out of Stock");
// }
// else{
//     console.log("Available");
// }

// // output --->  0 -> Out of Stock ,    8 ---> Available


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 11: Employee Salary Bonus
// Salary >50000
// Bonus 10000
// Salary >30000
// Bonus 5000
// Else
// Bonus 2000  */} 

// let salary = Number(prompt("Enter Salary"));

// if(salary > 50000){
//     console.log("Bonus: 10000");
// }
// else if(salary > 30000){
//     console.log("Bonus: 5000");
// }
// else{
//     console.log("Bonus: 2000");
// }

// //output ---->  45000  --- Bonus: 5000


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/

// {/* Task 12: Electricity Bill
// 0-100 Units
// ₹2
// 101-200
// ₹4
// Above 200
// ₹6
// Calculate total bill. */}

// let units = Number(prompt("Enter Units"));
// let bill;

// if(units <= 100){
//     bill = units * 2;
// }
// else if(units <= 200){
//     bill = (100 * 2) + ((units - 100) * 4);
// }
// else{
//     bill = (100 * 2) + (100 * 4) + ((units - 200) * 6);
// }
// console.log("Bill:", bill);

// // output ----> 250 --- Bill: 900

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 13: Movie Ticket Booking
// Age <5
// Free
// 5-18
// ₹100
// Above18
// ₹200      */}

// let age = Number(prompt("Enter Age"));

// if(age < 5){
//     console.log("Free");
// }
// else if(age <= 18){
//     console.log("100");
// }
// else{
//     console.log("200");
// }

// //output ----> 20 ----> 200


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 14: Hospital Token System
// Emergency
// Token 1
// Senior Citizen
// Priority
// Normal
// Regular Queue
// Use switch.     */}

// let patient = prompt("Enter Type");

// switch(patient){

// case "Emergency":
// console.log("Token 1");
// break;

// case "Senior Citizen":
// console.log("Priority");
// break;

// case "Normal":
// console.log("Regular Queue");
// break;

// default:
// console.log("Invalid");
// }

// //output ---> Emergency  ----- Token 1

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 15: Company Attendance
// Present
// Working
// Leave
// Leave Approved
// Absent
// Salary Deduction  */}

// let attendance = prompt("Enter Attendance");

// switch(attendance){

// case "Present":
// console.log("Working");
// break;

// case "Leave":
// console.log("Leave Approved");
// break;

// case "Absent":
// console.log("Salary Deduction");
// break;

// default:
// console.log("Invalid");
// }

// // output ----> Leave ---- Leave Approved

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 16: Grocery Cart Total
// let rice=500;
// let sugar=300;
// let oil=250;

// let total=rice+sugar+oil;

// console.log(total);
// Challenge
// If total >1000
// Apply 10% discount.   */}

// let rice = 500;
// let sugar = 300;
// let oil = 250;

// let total = rice + sugar + oil;

// if(total > 1000){
//     total = total - (total * 10 / 100);
// }

// console.log("Final Total:", total);

// // output ---> Final Total: 945

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/*  Task 17: Array Task
// Products

// Laptop
// Mouse
// Keyboard
// Monitor
// Print
// 1 Laptop
// 2 Mouse
// 3 Keyboard
// 4 Monitor
// Using for loop   */}

// let products = [
//     "Laptop",
//     "Mouse",
//     "Keyboard",
//     "Monitor"
// ];

// for(let i = 0; i < products.length; i++){

//     console.log(i + 1, products[i]);

// }

// // output 
// // 1 Laptop
// // 2 Mouse
// // 3 Keyboard
// // 4 Monitor


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/


// {/* Task 18: Employee Database
// let employee={
// name:"Rahul",
// role:"Developer",
// salary:50000
// }
// Print
// Rahul

// Developer
// 50000
// Using for...in   */}


// let employee = {
//     name: "Rahul",
//     role: "Developer",
//     salary: 50000
// };

// for(let key in employee){
//     console.log(employee[key]);
// }

// // output 
// // Rahul
// // Developer
// // 50000

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/

// {/* Task 19: Type Casting
// Convert
// "100"
// to Number
// "true"
// to Boolean
// 200
// to String
// Expected
// Number("100")
// Boolean("true")
// String(200)     */}

// let num = Number("100");
// let bool = Boolean("true");
// let str = String(200);

// console.log(num, typeof num);
// console.log(bool, typeof bool);
// console.log(str, typeof str);

// // output 
// // 100 number
// // true boolean
// // 200 string

// /*----------------------------------------------------------------------------------------------------------------------------------------------*/

// {/* Task 20: Banking Menu
// 1 Deposit
// 2 Withdraw
// 3 Balance
// 4 Exit
// Use switch.    */}

// let choice = Number(prompt(`1.Deposit 2.Withdraw 3.Balance 4.Exit`));

// switch(choice){

// case 1:
// console.log("Deposit");
// break;

// case 2:
// console.log("Withdraw");
// break;

// case 3:
// console.log("Balance: 10000");
// break;

// case 4:
// console.log("Exit");
// break;

// default:
// console.log("Invalid Choice");
// }


// // output ----> 3 ---> Balance: 10000


// /*----------------------------------------------------------------------------------------------------------------------------------------------*/

// {/* Mini Project (Interview Level)
// Employee Management System (Console)
// Features:
// Add Employee
// Show Employee Details
// Calculate Bonus
// Check Attendance
// Print Salary
// Exit
// Concepts Used
// Variables
// Arrays
// Objects
// if-else
// switch
// for loop
// for...of
// for...in
// Operators
// Template Literals  */}

// // Employee Management System

// let employees = [
//     {
//         id: 101,
//         name: "Rahul",
//         role: "Developer",
//         salary: 60000,
//         attendance: "Present"
//     },
//     {
//         id: 102,
//         name: "Priya",
//         role: "Tester",
//         salary: 35000,
//         attendance: "Leave"
//     }
// ];

// let choice = Number(prompt(` 
// ========= Employee Management =========
// 1. Add Employee
// 2. Show Employee Details
// 3. Calculate Bonus
// 4. Check Attendance
// 5. Print Salary
// 6. Exit
// Enter your choice:
// `));

// switch (choice) {

// // Add Employee
//     case 1:

//         let id = Number(prompt("Enter Employee ID:"));
//         let name = prompt("Enter Employee Name:");
//         let role = prompt("Enter Employee Role:");
//         let salary = Number(prompt("Enter Salary:"));
//         let attendance = prompt("Enter Attendance (Present/Leave/Absent):");

//         employees.push({ id: id, name: name, role: role, salary: salary, attendance: attendance });

//         console.log("Employee Added Successfully!");
//         console.log("Employee List:");

//         for (let emp of employees) {
//             console.log(emp);
//         }
//         break;

// // Show Employee Details
//     case 2:
//         console.log("Employee Details");
//         for (let emp of employees) {
//             console.log("----------------------------");
//             for (let key in emp) {
//                 console.log(`${key} : ${emp[key]}`);
//             }
//         }
//         break;

// // Calculate Bonus
//     case 3:
//         console.log("Employee Bonus");
//         for (let emp of employees) {

//             let bonus = 0;

//             if (emp.salary > 50000) {
//                 bonus = 10000;
//             }
//             else if (emp.salary > 30000) {
//                 bonus = 5000;
//             }
//             else {
//                 bonus = 2000;
//             }
//             console.log(`${emp.name} -> Bonus : ₹${bonus}`);
//         }
//         break;

// // Check Attendance
//     case 4:
//         console.log("Attendance Report");
//         for (let emp of employees) {
//             if (emp.attendance === "Present") {
//                 console.log(`${emp.name} : Working`);
//             }
//             else if (emp.attendance === "Leave") {
//                 console.log(`${emp.name} : Leave Approved`);
//             }
//             else {
//                 console.log(`${emp.name} : Salary Deduction`);
//             }
//         }
//         break;

// // Print Salary
//     case 5:
//         console.log("Salary Details");
//         for (let emp of employees) {
//             console.log(`${emp.name} (${emp.role}) : ₹${emp.salary}`);
//         }
//         break;

// // Exit
//     case 6:
//         console.log("Thank You! Visit Again.");
//         break;
//     default:
//         console.log("Invalid Choice");
// }


// /*  output 
// ========= Employee Management =========

// 1. Add Employee
// 2. Show Employee Details
// 3. Calculate Bonus
// 4. Check Attendance
// 5. Print Salary
// 6. Exit

// Enter your choice: 1


// Employee Added Successfully!
// Employee List:

// {
//   id: 101,
//   name: "Rahul",
//   role: "Developer",
//   salary: 60000,
//   attendance: "Present"
// }

// {
//   id: 102,
//   name: "Priya",
//   role: "Tester",
//   salary: 35000,
//   attendance: "Leave"
// }

// {
//   id: 103,
//   name: "Arun",
//   role: "Full Stack Developer",
//   salary: 45000,
//   attendance: "Present"
// }

// */