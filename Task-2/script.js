// /* Task 1 - Employee Profile
// Create variables for an employee.
// Name
// Employee ID
// Department
// Salary
// IsPermanent */

// let name = "supriya" ;
// let employeeId = "EMP986" ;
// let department = "Full stack developer" ;
// let salary = 20000 ;
// let isPermanent = true ;

// console.log("Name :", name);                     // Name : supriya
// console.log("Employee ID :", employeeId);       // Employee ID : EMP986
// console.log("Department :", department);       // Department : Full stack developer
// console.log("Salary :", salary);              // Salary : 20000
// console.log("Permanent :", isPermanent);     // Permanent : true


// /* --------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 2 - Student Details
// Create one object called student.
// Properties:
// Name
// Age
// Course
// College
// Passed */

// let student = {
//     name : "Supriya",
//     age : 22 ,
//     course : "BTech",
//     college : "ABC",
//     passed : true
// }

// console.log("Student Name :", student.name);           // Student Name : Supriya
// console.log("Course :", student.course);              // Course : BTech
// console.log("Passed Status :", student.passed);       // Passed Status : true


// /* ---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 3 - Shopping Cart
// Create an array.
// Milk
// Rice
// Oil
// Sugar
// Soap */

// let products = ["Milk", "Rice", "Oil", "Sugar", "Soap"];

// console.log(products[0]);                                    // Milk
// console.log(products[2]);                                   // Oil
// console.log(products[products.length - 1]);                 // Soap
// console.log(products.length);                               // 5

// /* ---------------------------------------------------------------------------------------------------------------------------------------------*/

//  /* Task 4 - Company Employee Database
//  Create an object.
// {
//  name,
//  designation,
//  salary,
//  skills:[]
// } */ 


// let employee = {
//     name : "Supriya",
//     designation : "Full stack devloper",
//     salary : 30000,
//     skills : ["HTML","CSS", " javascript", "react"]
// };

// console.log("Employee Name :", employee.name);            // Employee Name : Supriya
// console.log("Designation :", employee.designation);      // Designation : Full stack devloper
// console.log("Second Skill :", employee.skills[1]);       // Second Skill : CSS

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 5 - Salary Calculation
// Basic Salary = 25000
// Bonus = 5000
// Calculate
// Total Salary
// Expected
// 30000  */

// let basicSalary = 25000;
// let bonus = 5000;
// let totalSalary = basicSalary + bonus;

// console.log("Total Salary :", totalSalary);  // Total Salary : 30000

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 6 - GST Calculator
// Product Price = 4500
// GST = 18%
// Find
// GST Amount 
// Final Amount */

// let productprice = 4500;
// let gst = 18;
// let gstAmount = productprice * gst / 100 ;
// let finalAmount = productprice + gst ;

// console.log("GST Amount :", gstAmount);        // GST Amount : 810
// console.log("Final Amount :", finalAmount);   // Final Amount : 4518 

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 7 - Even or Odd
// Take one number.
// Use Ternary Operator
// 25

// Output
// Odd Number */

// let number = 25;
// let result = number % 2 === 0 ? "Even Number" : "Odd Number";
// console.log(result);    //Odd Number

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 8 - Login System
// Username = admin
// Password = 12345
// Check using logical operators.
// If both correct
// Login Success
// Otherwise
// Invalid Credentials */

// let username = "admin";
// let password = 12345;

// if (username === "admin" && password === 12345) {
//     console.log("Login Success");
// } else {
//     console.log("Invalid Credentials");
// }

// // output  ====> Login Success

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/


// /* Task 9 - Voting Eligibility
// Age = 22
// Using ternary operator
// Output
// Eligible for Vote
// Else
// Not Eligible */

// let age = 22;
// let vote = age >= 18 ? "Eligible for Vote" : "Not Eligible";

// console.log(vote);     // Eligible for Vote

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 10 - EMI Eligibility
// Salary = 40000
// Experience = 3 Years
// Condition
// Salary > 30000
// Experience >=2 */ 

// let salary = 40000;
// let experience = 3;

// if (salary > 30000 && experience >= 2) {
//     console.log("Eligible");
// } else {
//     console.log("Not Eligible");
// }

// // Eligible 

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/


// /* Task 11 - Product Discount
// Price = 5000
// Discount = 10%
// Calculate
// Discount Amount
// Final Price */

// let price = 5000;
// let discount = 10;
// let discountAmount = price * discount / 100;
// let finalPrice = price - discountAmount;

// console.log("Discount Amount :", discountAmount);  // Discount Amount : 500
// console.log("Final Price :", finalPrice);          // Final Price : 4500

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /*  Task 12 - User Registration
// Create variables
// Name
// Email
// Phone
// City
// Print
// ----- User Details -----
// Name :
// Email :
// Phone :
// City :    */

// let name = "Supriya";
// let email = "supriya@gmail.com";
// let phone = "8765432190";
// let city = "Hyderabad";

// console.log("----- User Details -----");  //----- User Details -----
// console.log("Name :", name);              //Name : Supriya
// console.log("Email :", email);            // Email : supriya@gmail.com
// console.log("Phone :", phone);            // Phone : 8765432190
// console.log("City :", city);              // City : Hyderabad

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 13 - Social Media Profile
// Create one object.
// Username
// Followers
// Following
// Posts
// Verified
// Print
// Username
// Followers
// Verified Status */ 


// let profile = {
//     username: "supriya123",
//     followers: 1200,
//     following: 450,
//     posts: 75,
//     verified: true
// };

// console.log("Username :", profile.username);               //Username : supriya123
// console.log("Followers :", profile.followers);            //Followers : 1200
// console.log("Verified Status :", profile.verified);      // Verified Status : true

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 14 - Restaurant Menu
// Create an array.
// Idli
// Dosa
// Poori
// Meals
// Parotta
// Print
// Second Item
// Fourth Item
// Last Item */

// let menu = ["Idli", "Dosa", "Poori", "Meals", "Parotta"];

// console.log("Second Item :", menu[1]);                       // Second Item : Dosa
// console.log("Fourth Item :", menu[3]);                      // Fourth Item : Meals
// console.log("Last Item :", menu[menu.length - 1]);          // Last Item : Parotta

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* 
// Task 15 - Banking System
// Account Balance = 25000
// Withdraw = 8000
// Calculate
// Remaining Balance */

// let accountBalance = 25000;
// let withdraw = 8000;
// let remainingBalance = accountBalance - withdraw;

// console.log("Remaining Balance :", remainingBalance);  // Remaining Balance : 17000

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 16 - Mobile Store
// Mobile Price = 25000
// Exchange = 5000
// Coupon = 2000
// Calculate final amount. */

// let mobilePrice = 25000;
// let exchange = 5000;
// let coupon = 2000;
// let finalAmount = mobilePrice - exchange - coupon;

// console.log("Final Amount :", finalAmount);   // Final Amount : 18000

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 17 - Employee Promotion
// Experience = 5
// Performance = true
// If
// Experience >=5 && Performance == true
// Output
// Promotion Approved
// Else
// Promotion Pending */

// let experience = 5;
// let performance = true;

// if (experience >= 5 && performance === true) {
//     console.log("Promotion Approved");
// } else {
//     console.log("Promotion Pending");
// }

// // output ====> Promotion Approved

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /*  Task 18 - Movie Ticket
// Ticket Price = 180
// People = 5
// Calculate
// Total Amount */

// let ticketPrice = 180;
// let people = 5;
// let totalAmount = ticketPrice * people;

// console.log("Total Amount :", totalAmount);  // Total Amount : 900

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /* Task 19 - Weather App
// Temperature = 38
// Using ternary
// Hot Day
// Else
// Normal Weather */

// let temperature = 38;
// let weather = temperature >= 35 ? "Hot Day" : "Normal Weather";

// console.log(weather);  // Hot Day

// /*---------------------------------------------------------------------------------------------------------------------------------------------*/

// /*  Task 20 - Mini HR Management (Real-Time)
// Create an object.
// let employee = {
//     empCode: "EMP1001",
//     name: "Rahul",
//     department: "Frontend",
//     designation: "Associate Software Engineer",
//     salary: 28000,
//     skills: ["HTML","CSS","JavaScript","React"],
//     permanent: true
// }
// Print
// Employee Code
// Employee Name
// Department
// Salary
// Last Skill
// Permanent Status  */

// let employee = {
//     empCode: "EMP1001",
//     name: "Supriya",
//     department: "Frontend",
//     designation: "Associate Software Engineer",
//     salary: 28000,
//     skills: ["HTML", "CSS", "JavaScript", "React"],
//     permanent: true
// };

// console.log("Employee Code :", employee.empCode);                          // Employee Code : EMP1001
// console.log("Employee Name :", employee.name);                            // Employee Name : Supriya
// console.log("Department :", employee.department);                         // Department : Frontend
// console.log("Salary :", employee.salary);                                 // Salary : 28000
// console.log("Last Skill :", employee.skills[employee.skills.length - 1]); // Last Skill : React
// console.log("Permanent Status :", employee.permanent);                    // Permanent Status : true